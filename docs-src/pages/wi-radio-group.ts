import type { DocPage } from './types.js';

type RadioGroup = HTMLElementTagNameMap['wi-radio-group'];

function group(root: HTMLElement): RadioGroup | null {
  return root.querySelector<RadioGroup>('wi-radio-group');
}

const PLAN_ITEMS = [
  { label: 'Basic', value: 'basic' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise' },
];

/**
 * Data Input → wi-radio-group.
 *
 * Derived from src/components/wi-radio-group/README.md. `options`, `optionsProps`,
 * `value` and `button` are property-only, so those demos use `setup` and show
 * the payload in the "Agent JSON" tab.
 */
export const wiRadioGroupPage: DocPage = {
  id: 'wi-radio-group',
  title: 'wi-radio-group',
  category: 'Data Input',
  status: 'stable',
  summary:
    'A single-choice option set rendered from options. The group owns the ' +
    'selection (its value prop), which is what makes the options mutually ' +
    'exclusive for generated options. Manually supplied children manage their own selection. ' +
    'Set button to render the generated options as a segmented control.',
  examples: [
    {
      title: 'options and value',
      description:
        'Select an option: the group updates <code>value</code> and dispatches ' +
        '<code>wi-value-change</code> with <code>{ name, value, label }</code>. ' +
        'Child radio events are stopped, so you only see the group event.',
      html: `
        <wi-radio-group label="Plan" name="plan"></wi-radio-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.options = PLAN_ITEMS;
        el.value = 'pro';
      },
      sources: {
        html: `<wi-radio-group id="demo" label="Plan" name="plan"></wi-radio-group>
<script type="module">
  import 'wise-widgets/styles';
  import 'wise-widgets/wi-radio-group';
  const group = document.querySelector('#demo');
  group.options = [{ label: 'Basic', value: 'basic' }, { label: 'Pro', value: 'pro' }, { label: 'Enterprise', value: 'enterprise' }];
  group.value = 'pro';
</script>`,
      },
      json: {
        component: 'wi-radio-group',
        label: 'Plan',
        name: 'plan',
        value: 'pro',
        options: PLAN_ITEMS,
      },
    },
    {
      title: 'optionsProps (shared defaults)',
      description:
        '<code>optionsProps</code> is a <code>Partial&lt;WiRadioProps&gt;</code> ' +
        'applied to every option before its own props — handy for a shared ' +
        '<code>size</code> or <code>usage</code>.',
      html: `
        <wi-radio-group label="Priority" name="priority" gap="3"></wi-radio-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.optionsProps = { size: 'large', usage: 'notice' };
        el.options = [
          { label: 'Low', value: 'low' },
          { label: 'Normal', value: 'normal', usage: 'normal' },
          { label: 'High', value: 'high', usage: 'caution' },
          { label: 'Blocked', value: 'blocked', usage: 'danger' },
        ];
        el.value = 'high';
      },
      json: {
        component: 'wi-radio-group',
        label: 'Priority',
        name: 'priority',
        gap: '3',
        optionsProps: { size: 'large', usage: 'notice' },
        options: [
          { label: 'Low', value: 'low' },
          { label: 'Normal', value: 'normal', usage: 'normal' },
          { label: 'High', value: 'high', usage: 'caution' },
          { label: 'Blocked', value: 'blocked', usage: 'danger' },
        ],
      },
    },
    {
      title: 'button mode',
      description:
        '<code>button</code> renders the options as <code>wi-button</code>s ' +
        '(selected = <code>type="major"</code>). Pass an object to control ' +
        '<code>shape</code> and <code>size</code>; combine with <code>whole</code> ' +
        'or <code>gap="0"</code> for a fused segmented control. Use this instead ' +
        'of <code>wi-button-group</code> when the click means "select one".',
      html: `
        <div class="docs-col">
          <wi-radio-group label="View" name="view"></wi-radio-group>
          <wi-radio-group label="Billing" name="billing" whole></wi-radio-group>
          <wi-radio-group label="Range" name="range" gap="0"></wi-radio-group>
        </div>
      `,
      setup(root) {
        const view = root.querySelector<RadioGroup>('[name="view"]');
        if (view) {
          view.button = true;
          view.options = [
            { label: 'Day', value: 'day' },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
          ];
          view.value = 'week';
        }

        const billing = root.querySelector<RadioGroup>('[name="billing"]');
        if (billing) {
          billing.button = { shape: 'capsule', size: 'small' };
          billing.options = [
            { label: 'Monthly', value: 'monthly' },
            { label: 'Annual', value: 'annual', icon: 'e838' },
          ];
          billing.value = 'monthly';
        }

        const range = root.querySelector<RadioGroup>('[name="range"]');
        if (range) {
          range.button = { shape: 'rectangle', size: 'mini' };
          range.options = [
            { label: '1D', value: '1d' },
            { label: '1W', value: '1w' },
            { label: '1M', value: '1m' },
            { label: '1Y', value: '1y' },
          ];
          range.value = '1m';
        }
      },
      json: {
        component: 'wi-radio-group',
        label: 'Billing',
        name: 'billing',
        value: 'monthly',
        whole: true,
        button: { shape: 'capsule', size: 'small' },
        options: [
          { label: 'Monthly', value: 'monthly' },
          { label: 'Annual', value: 'annual', icon: 'e838' },
        ],
      },
    },
    {
      title: 'Layout props',
      description:
        'Forwarded to the inner <code>wi-group</code>: <code>gap</code> (0–4), ' +
        '<code>direction</code>, <code>justify-content</code>, <code>wrap</code> and ' +
        '<code>inline</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-radio-group label="Column" name="layout-column" direction="column" gap="1"></wi-radio-group>
          <wi-radio-group label="Space between" name="layout-justify" justify-content="space-between" gap="1"></wi-radio-group>
          <wi-radio-group label="No wrap" name="layout-wrap" wrap="nowrap" gap="1" style="max-width: 240px;"></wi-radio-group>
        </div>
      `,
      setup(root) {
        const items = [
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
          { label: 'Gamma', value: 'gamma' },
        ];
        for (const name of ['layout-column', 'layout-justify', 'layout-wrap']) {
          const el = root.querySelector<RadioGroup>(`[name="${name}"]`);
          if (!el) continue;
          el.options = items;
          el.value = 'beta';
        }
      },
    },
    {
      title: 'required, readOnly and disabled',
      description:
        '<code>required</code> marks the label and every option; ' +
        '<code>readOnly</code> (attribute <code>readonly</code>) shows the ' +
        'current value but swallows changes; <code>disabled</code> disables the ' +
        'whole set. Neither read-only nor disabled dispatch an event.',
      html: `
        <div class="docs-col">
          <wi-radio-group label="Required" name="flags-required" required></wi-radio-group>
          <wi-radio-group label="Read only" name="flags-readonly" readonly></wi-radio-group>
          <wi-radio-group label="Disabled" name="flags-disabled" disabled></wi-radio-group>
        </div>
      `,
      setup(root) {
        for (const [name, value] of [
          ['flags-required', undefined],
          ['flags-readonly', 'pro'],
          ['flags-disabled', 'pro'],
        ] as const) {
          const el = root.querySelector<RadioGroup>(`[name="${name}"]`);
          if (!el) continue;
          el.options = PLAN_ITEMS;
          if (value !== undefined) el.value = value;
        }
      },
      json: {
        component: 'wi-radio-group',
        label: 'Plan',
        name: 'plan',
        required: true,
        readOnly: false,
        disabled: false,
        options: PLAN_ITEMS,
      },
    },
    {
      title: 'error and prompt',
      description:
        '<code>error</code> flags the set (validation styling) and ' +
        '<code>prompt</code> renders a helper/validation message underneath.',
      html: `
        <div class="docs-col">
          <wi-radio-group label="Plan" name="error-plain" prompt="Pick the plan that matches your team size."></wi-radio-group>
          <wi-radio-group label="Plan" name="error-flag" error prompt="A plan is required."></wi-radio-group>
        </div>
      `,
      setup(root) {
        const plain = root.querySelector<RadioGroup>('[name="error-plain"]');
        if (plain) plain.options = PLAN_ITEMS;

        const flagged = root.querySelector<RadioGroup>('[name="error-flag"]');
        if (flagged) {
          flagged.options = PLAN_ITEMS;
          flagged.optionsProps = { usage: 'danger' };
        }
      },
    },
    {
      title: 'Icons in options',
      description:
        'Each item is a full <code>WiRadioProps</code>, so options can carry an ' +
        '<code>icon</code>, <code>iconPosition</code>, <code>size</code>, ' +
        '<code>usage</code> or their own <code>disabled</code>.',
      html: `
        <div class="docs-col">
          <wi-radio-group label="Quality" name="icons" gap="3"></wi-radio-group>
          <wi-radio-group label="Quality (buttons)" name="icons-button" gap="1"></wi-radio-group>
        </div>
      `,
      setup(root) {
        const items = [
          { label: 'Draft', value: 'draft', icon: 'e3c9' },
          { label: 'Reviewed', value: 'reviewed', icon: 'e8b6' },
          {
            label: 'Published',
            value: 'published',
            icon: 'e5ca',
            usage: 'safe' as const,
          },
          {
            label: 'Archived',
            value: 'archived',
            icon: 'e872',
            disabled: true,
          },
        ];

        const radios = root.querySelector<RadioGroup>('[name="icons"]');
        if (radios) {
          radios.options = items;
          radios.value = 'reviewed';
        }

        const buttons = root.querySelector<RadioGroup>('[name="icons-button"]');
        if (buttons) {
          buttons.button = { size: 'small' };
          buttons.options = items;
          buttons.value = 'reviewed';
        }
      },
      json: {
        component: 'wi-radio-group',
        label: 'Quality',
        name: 'quality',
        value: 'reviewed',
        options: [
          { label: 'Draft', value: 'draft', icon: 'e3c9' },
          { label: 'Reviewed', value: 'reviewed', icon: 'e8b6' },
          {
            label: 'Published',
            value: 'published',
            icon: 'e5ca',
            usage: 'safe',
          },
          {
            label: 'Archived',
            value: 'archived',
            icon: 'e872',
            disabled: true,
          },
        ],
      },
    },
    {
      title: 'Invalid input fallbacks',
      description:
        'Unknown enum values fall back to the default instead of throwing, and a ' +
        'null/undefined item is skipped. Duplicate option values warn in ' +
        'development but still render deterministically. Open the console to see ' +
        'the warnings.',
      html: `
        <wi-radio-group label="Fallbacks" name="fallbacks"></wi-radio-group>
      `,
      setup(root) {
        const el = group(root);
        if (!el) return;
        el.options = [
          { label: 'Valid', value: 'valid', size: 'middle' },
          // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
          { label: 'Bad size', value: 'bad-size', size: 'huge' } as any,
          // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
          null as any,
        ];
      },
      json: {
        note: 'Invalid: size is not one of mini|small|middle|large|extra, and null is not an item.',
        component: 'wi-radio-group',
        options: [{ label: 'Bad size', value: 'bad-size', size: 'huge' }, null],
      },
    },
  ],
};

export default wiRadioGroupPage;
