import type { DocPage } from './types.js';

type Switch = HTMLElementTagNameMap['wi-switch'];

/**
 * Data Input → wi-switch.
 *
 * Derived from src/components/wi-switch/README.md and spec.ts.
 * Event: wi-value-change { name?, value }.
 * Property-only: options (tuple), value (boolean/string/number).
 */
export const wiSwitchPage: DocPage = {
  id: 'wi-switch',
  title: 'wi-switch',
  category: 'Data Input',
  status: 'stable',
  summary:
    'A binary toggle backed by a native checkbox with role="switch". Use for ' +
    'on/off settings that take effect immediately (boolean mode), or a choice ' +
    'between exactly two labeled options via the options tuple.',
  examples: [
    {
      title: 'Boolean on / off',
      description:
        'Toggle the switch: <code>wi-value-change</code> fires with ' +
        '<code>{ name?, value }</code>. Off by default; set <code>value</code> ' +
        'to <code>true</code> for on.',
      html: `
        <div class="docs-row">
          <wi-switch label="Off"></wi-switch>
          <wi-switch label="On" value="true"></wi-switch>
        </div>
      `,
      json: { component: 'wi-switch', label: 'Enable notifications', value: true },
    },
    {
      title: 'Sizes',
      description:
        '<code>small</code>, <code>middle</code> (default), <code>large</code>, ' +
        '<code>extra</code>.',
      html: `
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="small" size="small" value="true"></wi-switch>
          <wi-switch label="middle" size="middle" value="true"></wi-switch>
          <wi-switch label="large" size="large" value="true"></wi-switch>
          <wi-switch label="extra" size="extra" value="true"></wi-switch>
        </div>
      `,
      json: { component: 'wi-switch', label: 'middle', size: 'middle', value: true },
    },
    {
      title: 'Usage',
      description:
        '<code>normal</code>, <code>safe</code>, <code>notice</code>, ' +
        '<code>caution</code>, <code>danger</code>. Controls the "on" track color. ' +
        'Use <code>danger</code> only for risky toggles.',
      html: `
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="normal" usage="normal" value="true"></wi-switch>
          <wi-switch label="safe" usage="safe" value="true"></wi-switch>
          <wi-switch label="notice" usage="notice" value="true"></wi-switch>
          <wi-switch label="caution" usage="caution" value="true"></wi-switch>
          <wi-switch label="danger" usage="danger" value="true"></wi-switch>
        </div>
      `,
      json: { component: 'wi-switch', label: 'danger', usage: 'danger', value: true },
    },
    {
      title: 'States: readonly, disabled, required',
      description:
        '<code>readonly</code> blocks changes but stays focusable. ' +
        '<code>disabled</code> blocks everything. <code>required</code> adds ' +
        'an asterisk on the label.',
      html: `
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="Off"></wi-switch>
          <wi-switch label="On" value="true"></wi-switch>
          <wi-switch label="Read-only on" value="true" readonly></wi-switch>
          <wi-switch label="Read-only off" readonly></wi-switch>
          <wi-switch label="Disabled off" disabled></wi-switch>
          <wi-switch label="Disabled on" value="true" disabled></wi-switch>
          <wi-switch label="Required" required></wi-switch>
        </div>
      `,
      json: {
        component: 'wi-switch',
        label: 'Enable',
        value: true,
        readOnly: false,
        disabled: false,
        required: false,
      },
    },
    {
      title: 'Label positions',
      description:
        '<code>labelPosition</code>: <code>start</code> (default, label before ' +
        'track) or <code>end</code> (label after track).',
      html: `
        <div class="docs-row" style="gap: 24px;">
          <wi-switch label="Label at start" label-position="start" value="true"></wi-switch>
          <wi-switch label="Label at end" label-position="end" value="true"></wi-switch>
        </div>
      `,
      json: { component: 'wi-switch', label: 'Label at end', labelPosition: 'end', value: true },
    },
    {
      title: 'Error and prompt',
      description:
        '<code>error</code> colors track/label/prompt with danger. ' +
        '<code>prompt</code> shows a message below. ' +
        '<code>promptLevel</code>: <code>safe</code>, <code>notice</code>, ' +
        '<code>caution</code>, <code>danger</code>.',
      html: `
        <div class="docs-col">
          <wi-switch label="Muted prompt" value="true" prompt="Takes effect immediately"></wi-switch>
          <wi-switch label="Error (danger)" value="true" error usage="danger" prompt="This setting conflicts with your plan" prompt-level="danger"></wi-switch>
          <wi-switch label="Caution" value="true" usage="caution" prompt="Be careful with this setting" prompt-level="caution"></wi-switch>
        </div>
      `,
      json: {
        component: 'wi-switch',
        label: 'Dangerous setting',
        value: true,
        error: true,
        usage: 'danger',
        prompt: 'This setting conflicts with your plan',
      },
    },
    {
      title: 'Options mode (two options)',
      description:
        'Set <code>options</code> to a tuple of exactly two ' +
        '<code>{ label?, icon?, value? }</code> objects [off, on]. ' +
        'The track shows the current option\'s label/icon. ' +
        '<code>options</code> is property-only.',
      html: `
        <div class="docs-col">
          <wi-switch id="switch-billing" label="Billing cycle" name="billing"></wi-switch>
          <wi-switch id="switch-theme" label="Theme" name="theme"></wi-switch>
          <wi-switch id="switch-icons" label="Icon-only faces" name="faces"></wi-switch>
          <wi-switch id="switch-numeric" label="Numeric values" name="tier"></wi-switch>
        </div>
      `,
      setup(root) {
        const billing = root.querySelector<Switch>('#switch-billing');
        if (billing) {
          billing.options = [
            { label: 'Monthly', value: 'monthly' },
            { label: 'Yearly', value: 'yearly' },
          ];
          billing.value = 'monthly';
        }

        const theme = root.querySelector<Switch>('#switch-theme');
        if (theme) {
          theme.options = [
            { label: 'Light', value: 'light', icon: 'e88a' },
            { label: 'Dark', value: 'dark', icon: 'e876' },
          ];
          theme.usage = 'notice';
          theme.value = 'dark';
        }

        const icons = root.querySelector<Switch>('#switch-icons');
        if (icons) {
          icons.options = [{ icon: 'f337' }, { icon: 'e879' }];
        }

        const numeric = root.querySelector<Switch>('#switch-numeric');
        if (numeric) {
          numeric.options = [
            { label: 'Off', value: 0 },
            { label: 'On', value: 1 },
          ];
          numeric.value = 1;
        }
      },
      json: {
        component: 'wi-switch',
        label: 'Billing cycle',
        name: 'billing',
        value: 'monthly',
        options: [
          { label: 'Monthly', value: 'monthly' },
          { label: 'Yearly', value: 'yearly', icon: 'e88a' },
        ],
      },
    },
    {
      title: 'Settings panel (composition)',
      description:
        'A realistic preferences form combining wi-switch boolean and ' +
        'options mode, wi-input, wi-checkbox-group, and wi-flex layout.',
      html: `
        <wi-flex direction="column" gap="3" style="max-width: 440px; padding: 20px; border: 1px solid var(--color-gray-80); border-radius: 8px;">
          <h3 style="margin: 0;">Preferences</h3>
          <wi-switch label="Enable notifications" name="prefs-notify" usage="safe" value="true" prompt="Push and email alerts"></wi-switch>
          <wi-switch label="Auto-update" name="prefs-update" usage="notice"></wi-switch>
          <wi-switch id="prefs-billing" label="Billing cycle" name="prefs-billing"></wi-switch>
          <wi-switch label="Delete logs on exit" name="prefs-purge" usage="danger" prompt-level="caution" prompt="Logs cannot be recovered"></wi-switch>
          <wi-switch label="Experimental UI" name="prefs-experimental" readonly prompt="Managed by your administrator"></wi-switch>
          <wi-input id="prefs-name" label="Display name" name="prefs-name" value="Ada"></wi-input>
          <wi-checkbox-group id="prefs-features" label="Beta features" name="prefs-features"></wi-checkbox-group>
          <wi-flex justify-content="end" gap="1">
            <wi-button type="minor" label="Cancel"></wi-button>
            <wi-button type="major" usage="safe" label="Save"></wi-button>
          </wi-flex>
        </wi-flex>
      `,
      setup(root) {
        const billing = root.querySelector<Switch>('#prefs-billing');
        if (billing) {
          billing.options = [
            { label: 'Monthly', value: 'monthly' },
            { label: 'Yearly', value: 'yearly' },
          ];
          billing.value = 'monthly';
        }

        type CheckboxGroup = HTMLElementTagNameMap['wi-checkbox-group'];
        const features = root.querySelector<CheckboxGroup>('#prefs-features');
        if (features) {
          features.options = [
            { label: 'Dark mode', value: 'dark' },
            { label: 'Spaces', value: 'spaces' },
          ];
          features.value = ['dark'];
        }
      },
      json: {
        component: 'wi-switch',
        label: 'Enable notifications',
        name: 'notifications',
        value: true,
        usage: 'safe',
      },
    },
  ],
};

export default wiSwitchPage;