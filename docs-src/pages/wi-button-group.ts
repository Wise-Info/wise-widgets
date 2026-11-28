import type { DocPage } from './types.js';

type ButtonGroup = HTMLElementTagNameMap['wi-button-group'];

/** Convenience for the `setup` hooks: one group per demo box. */
function group(root: HTMLElement): ButtonGroup | null {
  return root.querySelector<ButtonGroup>('wi-button-group');
}

/**
 * General → wi-button-group.
 *
 * Derived from src/components/wi-button-group/README.md. The component is
 * data-driven: `items` / `itemsProps` are property-only (`attribute: false`),
 * so those demos use the `setup` hook and show the payload in the
 * "Agent JSON" tab.
 */
export const wiButtonGroupPage: DocPage = {
  id: 'wi-button-group',
  title: 'wi-button-group',
  category: 'General',
  status: 'stable',
  summary:
    'A row (or column) of wi-buttons rendered from an items array. Prefer items ' +
    'for generated UI, or provide children for manually composed content. ' +
    'Layout props (gap, direction, justify-content, wrap) come from wi-group.',
  examples: [
    {
      title: 'items (data-driven, preferred)',
      description:
        '<code>items</code> is an array of <code>WiButtonProps</code>. Per-item ' +
        'props win over the group defaults. The buttons dispatch ' +
        '<code>wi-button-click</code> with their own <code>value</code> — click ' +
        'them and watch the log.',
      html: `
        <wi-button-group id="items"></wi-button-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.items = [
          { label: 'Back', icon: 'e5c4' },
          {
            label: 'Save',
            value: 'save',
            type: 'major',
            usage: 'safe',
            icon: 'e161',
          },
          { label: 'Delete', value: 'delete', usage: 'danger', icon: 'e872' },
        ];
      },
      sources: {
        html: `<wi-button-group id="demo"></wi-button-group>
<script type="module">
  import 'wise-widgets/styles';
  import 'wise-widgets/wi-button-group';
  const group = document.querySelector('#demo');
  group.items = [{ label: 'Back', icon: 'e5c4' }, { label: 'Save', value: 'save', type: 'major', usage: 'safe', icon: 'e161' }, { label: 'Delete', value: 'delete', usage: 'danger', icon: 'e872' }];
</script>`,
      },
      json: {
        component: 'wi-button-group',
        items: [
          { label: 'Back', icon: 'e5c4' },
          {
            label: 'Save',
            value: 'save',
            type: 'major',
            usage: 'safe',
            icon: 'e161',
          },
          { label: 'Delete', value: 'delete', usage: 'danger', icon: 'e872' },
        ],
      },
    },
    {
      title: 'itemsProps (shared defaults)',
      description:
        '<code>itemsProps</code> is a <code>Partial&lt;WiButtonProps&gt;</code> ' +
        "applied to every button before the item's own props, so a whole toolbar " +
        'can share <code>size</code>/<code>type</code>.',
      html: `
        <wi-button-group id="items-props" gap="1"></wi-button-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.itemsProps = { size: 'small', type: 'minor', shape: 'capsule' };
        el.items = [
          { label: 'Cut', icon: 'e14e' },
          { label: 'Copy', icon: 'e14d' },
          { label: 'Paste', icon: 'e14f' },
          { label: 'Delete', icon: 'e872', usage: 'danger' },
        ];
      },
      json: {
        component: 'wi-button-group',
        gap: '1',
        itemsProps: { size: 'small', type: 'minor', shape: 'capsule' },
        items: [
          { label: 'Cut', icon: 'e14e' },
          { label: 'Copy', icon: 'e14d' },
          { label: 'Paste', icon: 'e14f' },
          { label: 'Delete', icon: 'e872', usage: 'danger' },
        ],
      },
    },
    {
      title: 'whole (segmented control)',
      description:
        '<code>whole</code> fuses the buttons into one segmented control ' +
        '(<code>gap</code> effectively becomes 0). Same effect with ' +
        '<code>gap="0"</code>.',
      html: `
        <div class="docs-col">
          <wi-button-group id="segmented" whole></wi-button-group>
          <wi-button-group id="segmented-capsule" gap="0"></wi-button-group>
        </div>
      `,
      setup(root) {
        const items: ButtonGroup['items'] = [
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week', type: 'major' },
          { label: 'Month', value: 'month' },
        ];
        const first = root.querySelector<ButtonGroup>('#segmented');
        if (first) first.items = items;

        const second = root.querySelector<ButtonGroup>('#segmented-capsule');
        if (second) {
          second.itemsProps = { shape: 'capsule', size: 'small' };
          second.items = items;
        }
      },
      json: {
        component: 'wi-button-group',
        whole: true,
        items: [
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week', type: 'major' },
          { label: 'Month', value: 'month' },
        ],
      },
    },
    {
      title: 'label, required and inline',
      description:
        '<code>label</code> renders a group caption (<code>aria-label</code> on ' +
        'the inner group), <code>required</code> marks it, and <code>inline</code> ' +
        'switches the host to inline-flex so text can flow around it.',
      html: `
        <div class="docs-col">
          <wi-button-group label="Actions" required>
            <wi-button type="minor" label="Cancel"></wi-button>
            <wi-button type="major" usage="safe" label="Confirm"></wi-button>
          </wi-button-group>
          <p>
            Inline:
            <wi-button-group inline gap="1">
              <wi-button size="small" type="text" label="one"></wi-button>
              <wi-button size="small" type="text" label="two"></wi-button>
            </wi-button-group>
            inside a sentence.
          </p>
        </div>
      `,
      json: {
        component: 'wi-button-group',
        label: 'Actions',
        required: true,
        items: [
          { label: 'Cancel' },
          { label: 'Confirm', type: 'major', usage: 'safe' },
        ],
      },
    },
    {
      title: 'direction, justify and wrap',
      description:
        'Layout props are forwarded to the inner <code>wi-group</code>: ' +
        '<code>direction</code>, <code>justify-content</code>, <code>wrap</code> and ' +
        '<code>gap</code> (0–4 → 0/8/16/24/32px).',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-button-group direction="column" gap="1" style="width: 200px;">
            <wi-button type="minor" label="Stacked 1"></wi-button>
            <wi-button type="minor" label="Stacked 2"></wi-button>
            <wi-button type="major" label="Stacked 3"></wi-button>
          </wi-button-group>
          <wi-button-group justify-content="space-between" gap="1" class="docs-full">
            <wi-button type="text" label="Left"></wi-button>
            <wi-button type="text" label="Middle"></wi-button>
            <wi-button type="text" label="Right"></wi-button>
          </wi-button-group>
          <wi-button-group justify-content="center" gap="2" wrap="nowrap" style="max-width: 260px;">
            <wi-button size="small" type="minor" label="nowrap"></wi-button>
            <wi-button size="small" type="minor" label="keeps"></wi-button>
            <wi-button size="small" type="minor" label="one line"></wi-button>
          </wi-button-group>
        </div>
      `,
    },
    {
      title: 'disabled group',
      description:
        '<code>disabled</code> disables every button in the group, including ' +
        'items rendered from the <code>items</code> array. Clicks are swallowed, ' +
        'so the event log stays empty.',
      html: `
        <wi-button-group disabled gap="1">
          <wi-button type="minor" label="Disabled A"></wi-button>
          <wi-button type="major" label="Disabled B"></wi-button>
        </wi-button-group>
      `,
      json: {
        component: 'wi-button-group',
        disabled: true,
        items: [
          { label: 'Disabled A' },
          { label: 'Disabled B', type: 'major' },
        ],
      },
    },
    {
      title: 'Children',
      description:
        'Hand-authored children follow any generated items. Shared item properties and disabled cascading apply to generated items, not to manually supplied children.',
      html: `
        <wi-button-group gap="2" justify-content="end">
          <wi-button type="text" label="Docs"></wi-button>
          <wi-button type="minor" icon="e872" usage="danger" label="Remove"></wi-button>
          <wi-button type="major" usage="safe" icon="e5ca" label="Publish"></wi-button>
        </wi-button-group>
      `,
    },
    {
      title: 'Mixed types and sizes in one row',
      description:
        'A realistic toolbar: item props override the shared ' +
        '<code>itemsProps</code>, so one primary action can stand out.',
      html: `
        <wi-button-group id="toolbar" label="Toolbar" gap="2" justify-content="space-between"></wi-button-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.itemsProps = { type: 'minor', size: 'small' };
        el.items = [
          { label: 'Refresh', icon: 'e5d5' },
          { label: 'Search', icon: 'e8b6' },
          { label: 'Export', icon: 'f090' },
          {
            label: 'New',
            icon: 'e145',
            type: 'major',
            size: 'small',
            usage: 'safe',
          },
        ];
      },
      json: {
        component: 'wi-button-group',
        label: 'Toolbar',
        gap: '2',
        justifyContent: 'space-between',
        itemsProps: { type: 'minor', size: 'small' },
        items: [
          { label: 'Refresh', icon: 'e5d5' },
          { label: 'Search', icon: 'e8b6' },
          { label: 'Export', icon: 'f090' },
          { label: 'New', icon: 'e145', type: 'major', usage: 'safe' },
        ],
      },
    },
  ],
};

export default wiButtonGroupPage;
