import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WI_CHECKBOX_SIZES, wiCheckboxSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

import '#components/wi-checkbox/wi-checkbox';

const meta: Meta = {
  title: 'Components/Data Input/wi-checkbox',
  component: 'wi-checkbox',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiCheckboxSpec),
};

export default meta;
type Story = StoryObj;

// biome-ignore lint/suspicious/noExplicitAny: Story args are framework-owned.
const Template = (args: any) => html`
  <wi-checkbox
    name="story-checkbox"
    .label=${args.label}
    .value=${args.value}
    ?checked=${args.checked}
    ?indeterminate=${args.indeterminate}
    ?required=${args.required}
    ?readonly=${args.readOnly}
    ?disabled=${args.disabled}
    size=${ifDefined(args.size)}
    usage=${ifDefined(args.usage)}
    .icon=${args.icon}
    icon-position=${ifDefined(args.iconPosition)}
    ?icon-only=${args.iconOnly}
  ></wi-checkbox>
`;

export const Default: Story = {
  args: {
    label: 'Checkbox',
    value: 'checkbox',
    size: 'middle',
    usage: 'normal',
  },
  render: Template,
};

export const States: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-checkbox label="Unchecked" value="unchecked"></wi-checkbox>
      <wi-checkbox label="Checked" value="checked" checked></wi-checkbox>
      <wi-checkbox label="Indeterminate" value="indeterminate" indeterminate></wi-checkbox>
      <wi-checkbox label="Readonly" value="readonly" readonly checked></wi-checkbox>
      <wi-checkbox label="Disabled" value="disabled" disabled></wi-checkbox>
      <wi-checkbox label="Disabled checked" value="disabled-checked" disabled checked></wi-checkbox>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center">
      ${WI_CHECKBOX_SIZES.map(
        (size) =>
          html`<wi-checkbox label=${size} value=${size} size=${size} checked></wi-checkbox>`,
      )}
    </div>
  `,
};

export const Usage: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-checkbox label="Normal" value="normal" usage="normal" checked></wi-checkbox>
      <wi-checkbox label="Safe" value="safe" usage="safe" checked></wi-checkbox>
      <wi-checkbox label="Notice" value="notice" usage="notice" checked></wi-checkbox>
      <wi-checkbox label="Caution" value="caution" usage="caution" checked></wi-checkbox>
      <wi-checkbox label="Danger" value="danger" usage="danger" checked></wi-checkbox>
    </div>
  `,
};

export const WithIcons: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center">
      <wi-checkbox label="Icon Start" value="icon-start" icon="e88a" checked></wi-checkbox>
      <wi-checkbox
        label="Icon End"
        value="icon-end"
        icon="e88a"
        icon-position="end"
        checked
      ></wi-checkbox>
      <wi-checkbox
        label="Only Icon"
        value="icon-only"
        icon="e88a"
        icon-only
        checked
      ></wi-checkbox>
    </div>
  `,
};

export const AgreeToTerms: Story = {
  name: 'Realistic: agree to terms',
  render: () => html`
    <wi-checkbox
      name="terms"
      label="I agree to the terms and conditions"
      value="agreed"
      required
      @wi-value-change=${(event: CustomEvent) => console.debug(event.detail)}
    ></wi-checkbox>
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
          name: 'Empty Label',
          description: 'Checkbox with empty label falls back to value',
          render: () =>
            html`<wi-checkbox label="" value="fallback-to-value"></wi-checkbox>`,
        },
        {
          name: 'No Label, No Value',
          description:
            'Checkbox with neither label nor value renders without crashing',
          render: () => html`<wi-checkbox></wi-checkbox>`,
        },
        {
          name: 'Undefined Label',
          description: 'Undefined label should fall back gracefully',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-checkbox .label=${undefined as any} value="undefined-label"></wi-checkbox>`,
        },
        {
          name: 'Very Long Label',
          description: 'Extremely long text should not crash or break layout',
          render: () =>
            html`<wi-checkbox .label=${'A'.repeat(200)}></wi-checkbox>`,
        },
        {
          name: 'Special Characters',
          description: 'Unicode, emojis and symbols should render safely',
          render: () =>
            html`<wi-checkbox label="特殊字符 & émojis 🚀 !@#$%"></wi-checkbox>`,
        },
        {
          name: 'HTML Injection Attempt',
          description: 'Label containing HTML tags should be escaped',
          render: () =>
            html`<wi-checkbox label="<script>alert('xss')</script>"></wi-checkbox>`,
        },
        {
          name: 'Invalid Size',
          description: 'Invalid size should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-checkbox .size=${'huge' as any} label="Invalid size"></wi-checkbox>`,
        },
        {
          name: 'Invalid Usage',
          description: 'Invalid usage should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-checkbox .usage=${'bad' as any} label="Invalid usage"></wi-checkbox>`,
        },
        {
          name: 'Checked + Indeterminate',
          description:
            'Both set — indeterminate paints over checked visually but checked state is preserved',
          render: () =>
            html`<wi-checkbox label="Checked + indeterminate" checked indeterminate></wi-checkbox>`,
        },
        {
          name: 'Icon-Only Without Label',
          description:
            'Icon-only checkbox without label loses its accessible name (a11y risk)',
          render: () => html`<wi-checkbox icon="e88a" icon-only></wi-checkbox>`,
        },
        {
          name: 'Readonly Click Attempt',
          description:
            'Clicking a readonly checked checkbox must not toggle it',
          render: () =>
            html`<wi-checkbox label="Readonly (try clicking)" checked readonly></wi-checkbox>`,
        },
        {
          name: 'Disabled + Required',
          description:
            'Disabled takes precedence; required has no interactive effect',
          render: () =>
            html`<wi-checkbox label="Disabled + required" disabled required></wi-checkbox>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
