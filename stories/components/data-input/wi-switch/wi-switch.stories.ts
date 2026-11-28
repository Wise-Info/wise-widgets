import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { wiSwitchSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

import '#components/wi-button/wi-button';
import '#components/wi-switch/wi-switch';

const meta: Meta = {
  title: 'Components/Data Input/wi-switch',
  component: 'wi-switch',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiSwitchSpec),
};

export default meta;
type Story = StoryObj;

// Helper to spread args, since lit needs explicit bindings for boolean/object properties
// biome-ignore lint/suspicious/noExplicitAny: <>
const Template = (args: any) => html`
  <wi-switch
    .label=${args.label}
    label-position=${ifDefined(args.labelPosition)}
    name=${ifDefined(args.name)}
    .value=${args.value}
    .options=${args.options}
    size=${ifDefined(args.size)}
    usage=${ifDefined(args.usage)}
    ?required=${args.required}
    ?readonly=${args.readOnly}
    ?disabled=${args.disabled}
    ?error=${args.error}
    prompt=${ifDefined(args.prompt)}
    prompt-level=${ifDefined(args.promptLevel)}
  ></wi-switch>
`;

export const Default: Story = {
  args: {
    label: 'Switch',
    name: 'demo',
  },
  render: Template,
};

export const Sizes: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center" style="gap: 16px;">
      ${wiSwitchSpec.enums.size.map(
        (size) => html`
          <wi-switch label=${size} size=${size} value="true"></wi-switch>
        `,
      )}
    </div>
  `,
};

export const Usages: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center" style="gap: 16px;">
      ${wiSwitchSpec.enums.usage.map(
        (usage) => html`
          <wi-switch label=${usage} usage=${usage} value="true"></wi-switch>
        `,
      )}
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center" style="gap: 24px;">
      <wi-switch label="Off"></wi-switch>
      <wi-switch label="On" value="true"></wi-switch>
      <wi-switch label="Read-only (on)" value="true" readonly></wi-switch>
      <wi-switch label="Read-only (off)" readonly></wi-switch>
      <wi-switch label="Disabled (off)" disabled></wi-switch>
      <wi-switch label="Disabled (on)" value="true" disabled></wi-switch>
      <wi-switch label="Required" required></wi-switch>
    </div>
  `,
};

export const LabelPositions: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center" style="gap: 24px;">
      <wi-switch label="Label at start" label-position="start" value="true"></wi-switch>
      <wi-switch label="Label at end" label-position="end" value="true"></wi-switch>
    </div>
  `,
};

export const OptionsMode: Story = {
  name: 'Options Mode (two options)',
  render: () => html`
    <div class="storybook-demo-row" style="flex-direction: column; gap: 16px; align-items: flex-start;">
      <wi-switch
        label="Billing cycle"
        name="billing"
        value="monthly"
        .options=${[
          { label: 'Monthly', value: 'monthly' },
          { label: 'Yearly', value: 'yearly' },
        ]}></wi-switch>
      <wi-switch
        label="Theme"
        name="theme"
        value="dark"
        usage="notice"
        .options=${[
          { label: 'Light', value: 'light', icon: 'e88a' },
          { label: 'Dark', value: 'dark', icon: 'e876' },
        ]}></wi-switch>
      <wi-switch
        label="Icon-only faces"
        name="faces"
        .options=${[{ icon: 'f337' }, { icon: 'e879' }]}></wi-switch>
      <wi-switch
        label="Numeric values (typed events)"
        name="tier"
        .value=${1}
        .options=${[
          { label: 'Off', value: 0 },
          { label: 'On', value: 1 },
        ]}></wi-switch>
    </div>
  `,
};

export const ErrorAndPrompts: Story = {
  render: () => html`
    <div class="storybook-demo-row" style="flex-direction: column; gap: 16px; align-items: flex-start;">
      <wi-switch label="Muted prompt" value="true" prompt="Takes effect immediately"></wi-switch>
      ${wiSwitchSpec.enums.promptLevel.map(
        (level) => html`
          <wi-switch
            label="Level: ${level}"
            value="true"
            usage=${level}
            prompt="Prompt with level '${level}'"
            prompt-level=${level}></wi-switch>
        `,
      )}
      <wi-switch
        label="Error (no level)"
        value="true"
        error
        prompt="This setting conflicts with your plan"></wi-switch>
    </div>
  `,
};

export const Composition: Story = {
  name: 'Settings Panel (composition)',
  render: () => html`
    <div
      style="
        display: flex;
        flex-direction: column;
        gap: 16px;
        max-width: 440px;
        padding: 20px;
        border: 1px solid var(--color-gray-80, #dcdcdc);
        border-radius: 8px;
      ">
      <h3 style="margin: 0;">Preferences</h3>
      <wi-switch
        label="Enable notifications"
        name="notifications"
        usage="safe"
        value="true"
        prompt="Push and email alerts"></wi-switch>
      <wi-switch label="Auto-update" name="auto-update" usage="notice"></wi-switch>
      <wi-switch
        label="Billing cycle"
        name="billing"
        value="monthly"
        .options=${[
          { label: 'Monthly', value: 'monthly' },
          { label: 'Yearly', value: 'yearly' },
        ]}></wi-switch>
      <wi-switch
        label="Delete logs on exit"
        name="purge-logs"
        usage="danger"
        prompt-level="caution"
        prompt="Logs cannot be recovered"></wi-switch>
      <wi-switch
        label="Experimental UI"
        name="experimental"
        readonly
        prompt="Managed by your administrator"></wi-switch>
      <div style="display: flex; justify-content: flex-end; gap: 8px;">
        <wi-button type="minor" label="Cancel"></wi-button>
        <wi-button type="major" usage="safe" label="Save"></wi-button>
      </div>
    </div>
  `,
};

// ─── Destructive Testing ─────────────────────────────────────────────────────

import { renderDestructiveTestCases } from '#stories/utils';

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Invalid Size',
          description:
            'Invalid size should fall back to "middle" with a warning',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-switch .size=${'huge' as any} label="Invalid size"></wi-switch>`,
        },
        {
          name: 'Invalid Usage',
          description:
            'Invalid usage should fall back to "normal" with a warning',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-switch .usage=${'urgent' as any} label="Invalid usage" value="true"></wi-switch>`,
        },
        {
          name: 'Invalid Label Position',
          description: 'Invalid labelPosition should fall back to "start"',
          render: () =>
            html`<wi-switch label-position="middle" label="Invalid position"></wi-switch>`,
        },
        {
          name: 'Invalid Prompt Level',
          description:
            'Invalid promptLevel should fall back to the default prompt color',
          render: () =>
            html`<wi-switch
              label="Invalid level"
              prompt-level="emergency"
              prompt="Level was invalid"></wi-switch>`,
        },
        {
          name: 'Options With One Entry',
          description:
            'A 1-element tuple is rejected: options are dropped, boolean mode',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-switch label="One option" .options=${[{ label: 'Only' }] as any}></wi-switch>`,
        },
        {
          name: 'Options With Three Entries',
          description:
            'A 3-element tuple is rejected: options are dropped, boolean mode',
          render: () =>
            html`<wi-switch
              label="Three options"
              .options=${
                // biome-ignore lint/suspicious/noExplicitAny: destructive test
                [{ label: 'A' }, { label: 'B' }, { label: 'C' }] as any
              }></wi-switch>`,
        },
        {
          name: 'Value Matches Neither Option',
          description:
            'Unknown value shows the off state and warns (fail-closed)',
          render: () =>
            html`<wi-switch
              label="Unknown value"
              value="weekly"
              .options=${[
                { label: 'Monthly', value: 'monthly' },
                { label: 'Yearly', value: 'yearly' },
              ]}></wi-switch>`,
        },
        {
          name: 'Option With Invalid Icon Object',
          description: 'Bad nested icon props reject the whole options tuple',
          render: () =>
            html`<wi-switch
              label="Bad icon object"
              .options=${
                // biome-ignore lint/suspicious/noExplicitAny: destructive test
                [{ icon: { size: 'gigantic' } }, { label: 'On' }] as any
              }></wi-switch>`,
        },
        {
          name: 'Option Without Label Or Value',
          description: 'Faces stay blank; values fall back to false/true',
          render: () =>
            html`<wi-switch label="Blank faces" .options=${[{}, {}]}></wi-switch>`,
        },
        {
          name: 'value="false" Attribute',
          description: 'HTML boolean convention: the string "false" means off',
          render: () =>
            html`<wi-switch label="Attribute false" value="false"></wi-switch>`,
        },
        {
          name: 'Empty Label',
          description: 'Empty label is treated as absent; no label gap remains',
          render: () => html`<wi-switch label="" value="true"></wi-switch>`,
        },
        {
          name: 'Very Long Label',
          description: 'Extremely long text should ellipsize, not break layout',
          render: () =>
            html`<wi-switch .label=${'A'.repeat(200)} value="true"></wi-switch>`,
        },
        {
          name: 'Special Characters',
          description: 'Unicode, emojis and symbols should render safely',
          render: () =>
            html`<wi-switch label="特殊字符 & émojis 🚀 !@#$%" value="true"></wi-switch>`,
        },
        {
          name: 'HTML Injection Attempt',
          description: 'Label containing HTML tags should be escaped',
          render: () =>
            html`<wi-switch label="<script>alert('xss')</script>"></wi-switch>`,
        },
        {
          name: 'ReadOnly + Disabled',
          description:
            'Combined flags: disabled wins visually, both block changes',
          render: () =>
            html`<wi-switch label="Readonly + disabled" value="true" readonly disabled></wi-switch>`,
        },
        {
          name: 'Required Without Label',
          description: 'Switch without an accessible name (a11y risk)',
          render: () => html`<wi-switch required value="true"></wi-switch>`,
        },
        {
          name: 'Error Without Prompt',
          description: 'Error coloring without any message below',
          render: () =>
            html`<wi-switch label="Error only" value="true" error></wi-switch>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
