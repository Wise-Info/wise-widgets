import type { DocPage } from './types.js';

type CheckboxGroup = HTMLElementTagNameMap['wi-checkbox-group'];

function group(root: HTMLElement): CheckboxGroup | null {
  return root.querySelector<CheckboxGroup>('wi-checkbox-group');
}

const OPTIONS = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push', icon: 'e88a' },
  { label: 'Fax (disabled)', value: 'fax', disabled: true },
];

/**
 * Data Input → wi-checkbox-group.
 *
 * Derived from src/components/wi-checkbox-group/README.md and spec.ts.
 * Event: wi-value-change { name?, value } (value is the full selected array).
 * Property-only: options, optionsProps, button, value.
 */
export const wiCheckboxGroupPage: DocPage = {
  id: 'wi-checkbox-group',
  title: 'wi-checkbox-group',
  category: 'Data Input',
  status: 'stable',
  summary:
    'A multi-choice option set rendered from options, each a wi-checkbox. ' +
    'Use for choosing zero or more values from a known list. Supports ' +
    'selectAll, button mode, and layout forwarding via wi-group. Manually supplied children manage their own selection.',
  examples: [
    {
      title: 'Options and value',
      description:
        'Select options: the group updates <code>value</code> and dispatches ' +
        '<code>wi-value-change</code> with <code>{ name?, value }</code> ' +
        '(the full selected array).',
      html: `
        <wi-checkbox-group label="Notifications" name="notifications"></wi-checkbox-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.options = OPTIONS;
        el.value = ['email'];
      },
      sources: {
        html: `<wi-checkbox-group id="demo" label="Notifications" name="notifications"></wi-checkbox-group>
<script type="module">
  import 'wise-widgets/styles';
  import 'wise-widgets/wi-checkbox-group';
  const group = document.querySelector('#demo');
  group.options = [{ label: 'Email', value: 'email' }, { label: 'SMS', value: 'sms' }, { label: 'Push', value: 'push', icon: 'e88a' }, { label: 'Fax (disabled)', value: 'fax', disabled: true }];
  group.value = ['email'];
</script>`,
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Notifications',
        name: 'notifications',
        value: ['email'],
        options: OPTIONS,
      },
    },
    {
      title: 'Select all',
      description:
        '<code>selectAll</code> adds a leading checkbox. It is checked when all ' +
        'are selected, indeterminate when partially selected. ' +
        'Checking it selects every non-disabled option; unchecking it clears. ' +
        'Customise its label with <code>selectAllLabel</code>.',
      html: `
        <wi-checkbox-group label="Notifications" name="notifications-sa" select-all select-all-label="Toggle all"></wi-checkbox-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.options = OPTIONS;
        el.value = ['email', 'sms'];
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Notifications',
        name: 'notifications',
        value: ['email', 'sms'],
        selectAll: true,
        options: OPTIONS,
      },
    },
    {
      title: 'Button mode',
      description:
        '<code>button</code> renders options as segmented wi-button toggles. ' +
        'Pass an object for <code>shape</code>. Combine with <code>whole</code> ' +
        'or <code>gap="0"</code> to fuse them.',
      html: `
        <wi-checkbox-group label="Billing" name="billing" gap="0" whole></wi-checkbox-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.button = { shape: 'capsule' };
        el.value = ['monthly'];
        el.options = [
          { label: 'Monthly', value: 'monthly' },
          { label: 'Annual', value: 'annual' },
          { label: 'Biennial', value: 'biennial', disabled: true },
        ];
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Billing',
        name: 'billing',
        value: ['monthly'],
        whole: true,
        button: { shape: 'capsule' },
        options: [
          { label: 'Monthly', value: 'monthly' },
          { label: 'Annual', value: 'annual' },
        ],
      },
    },
    {
      title: 'optionsProps (shared defaults)',
      description:
        '<code>optionsProps</code> is a <code>Partial&lt;WiCheckboxProps&gt;</code> ' +
        'applied to every option before its own props — handy for a shared ' +
        '<code>size</code> or <code>usage</code>.',
      html: `
        <div class="docs-col">
          <wi-checkbox-group label="small" name="size-small"></wi-checkbox-group>
          <wi-checkbox-group label="large" name="size-large"></wi-checkbox-group>
        </div>
      `,
      setup(root) {
        const small = root.querySelector<CheckboxGroup>('[name="size-small"]');
        if (small) {
          small.optionsProps = { size: 'small' };
          small.options = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];
          small.value = ['a'];
        }

        const large = root.querySelector<CheckboxGroup>('[name="size-large"]');
        if (large) {
          large.optionsProps = { size: 'large', usage: 'safe' };
          large.options = [{ label: 'C', value: 'c' }, { label: 'D', value: 'd' }];
          large.value = ['c'];
        }
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Options',
        name: 'opts',
        optionsProps: { size: 'large', usage: 'safe' },
        options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
      },
    },
    {
      title: 'required, readOnly and disabled',
      description:
        '<code>required</code> marks the label. <code>readonly</code> blocks ' +
        'changes. <code>disabled</code> disables every option. Group-level ' +
        'flags are OR-ed with each option\'s own flags.',
      html: `
        <div class="docs-col">
          <wi-checkbox-group label="Required" name="flags-required" required></wi-checkbox-group>
          <wi-checkbox-group label="Read only" name="flags-readonly" readonly></wi-checkbox-group>
          <wi-checkbox-group label="Disabled" name="flags-disabled" disabled></wi-checkbox-group>
        </div>
      `,
      setup(root) {
        const items = [
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
        ];

        const req = root.querySelector<CheckboxGroup>('[name="flags-required"]');
        if (req) req.options = items;

        const ro = root.querySelector<CheckboxGroup>('[name="flags-readonly"]');
        if (ro) {
          ro.options = items;
          ro.value = ['beta'];
        }

        const dis = root.querySelector<CheckboxGroup>('[name="flags-disabled"]');
        if (dis) {
          dis.options = items;
          dis.value = ['alpha'];
        }
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Flags',
        name: 'flags',
        required: true,
        readOnly: false,
        disabled: false,
        options: [
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
        ],
      },
    },
    {
      title: 'error and prompt',
      description:
        '<code>error</code> flags the group and <code>prompt</code> shows a ' +
        'message underneath.',
      html: `
        <wi-checkbox-group label="Interests" name="interests" error prompt="Select at least one interest."></wi-checkbox-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.options = [
          { label: 'Design', value: 'design' },
          { label: 'Engineering', value: 'engineering' },
        ];
      },
      json: {
        component: 'wi-checkbox-group',
        label: 'Interests',
        error: true,
        prompt: 'Select at least one interest.',
        options: [
          { label: 'Design', value: 'design' },
          { label: 'Engineering', value: 'engineering' },
        ],
      },
    },
    {
      title: 'Layout props',
      description:
        'Forwarded to the inner <code>wi-group</code>: <code>direction</code>, ' +
        '<code>gap</code>, <code>justify-content</code>, <code>wrap</code>, <code>inline</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-checkbox-group label="Column" name="layout-column" direction="column"></wi-checkbox-group>
          <wi-checkbox-group label="Space between" name="layout-justify" justify-content="space-between" style="max-width: 320px;"></wi-checkbox-group>
        </div>
      `,
      setup(root) {
        const items = [
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
          { label: 'Gamma', value: 'gamma' },
        ];
        for (const name of ['layout-column', 'layout-justify']) {
          const el = root.querySelector<CheckboxGroup>(`[name="${name}"]`);
          if (!el) continue;
          el.options = items;
          el.value = ['beta'];
        }
      },
    },
  ],
};

export default wiCheckboxGroupPage;