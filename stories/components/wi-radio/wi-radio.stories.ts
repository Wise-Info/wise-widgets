import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WiRadioPropEnum } from '#components';
import '../../../src/components/wi-radio/wi-radio';
import '../../../src/components/wi-radio/wi-radio-group';

const options = [
  { label: 'Basic', value: 'basic' },
  { label: 'Pro', value: 'pro', icon: 'e8d6' },
  { label: 'Enterprise', value: 'enterprise', disabled: true },
];

const meta: Meta = {
  title: 'Components/Data Input/wi-radio',
  component: 'wi-radio',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    checked: { control: 'boolean' },
    required: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: { control: 'inline-radio', options: WiRadioPropEnum.size },
    usage: { control: 'inline-radio', options: WiRadioPropEnum.usage },
    icon: { control: 'text' },
    iconPosition: { control: 'inline-radio', options: WiRadioPropEnum.iconPosition },
    iconOnly: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj;

// biome-ignore lint/suspicious/noExplicitAny: Story args are framework-owned.
const RadioTemplate = (args: any) => html`
  <wi-radio
    name="story-radio"
    .label=${args.label}
    .value=${args.value}
    ?checked=${args.checked}
    ?required=${args.required}
    ?readonly=${args.readOnly}
    ?disabled=${args.disabled}
    size=${ifDefined(args.size)}
    usage=${ifDefined(args.usage)}
    .icon=${args.icon}
    icon-position=${ifDefined(args.iconPosition)}
    ?icon-only=${args.iconOnly}
  ></wi-radio>
`;

export const Default: Story = {
  args: {
    label: 'Radio',
    value: 'radio',
    size: 'middle',
    usage: 'normal',
  },
  render: RadioTemplate,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; flex-wrap: wrap;">
      <wi-radio label="Unchecked" value="unchecked"></wi-radio>
      <wi-radio label="Checked" value="checked" checked></wi-radio>
      <wi-radio label="Readonly" value="readonly" readonly checked></wi-radio>
      <wi-radio label="Disabled" value="disabled" disabled></wi-radio>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
      ${WiRadioPropEnum.size.map(
        (size) => html`<wi-radio label=${size} value=${size} size=${size} checked></wi-radio>`,
      )}
    </div>
  `,
};

export const GroupItems: Story = {
  render: () => html`
    <wi-radio-group
      label="Plan"
      name="plan"
      .value=${'pro'}
      .items=${options}
      @wi-value-change=${(event: CustomEvent) => console.debug(event.detail)}
    ></wi-radio-group>
  `,
};

export const ButtonMode: Story = {
  render: () => html`
    <wi-radio-group
      label="Billing"
      name="billing"
      gap="0"
      whole
      .button=${{ shape: 'capsule', size: 'small' }}
      .value=${'monthly'}
      .items=${[
        { label: 'Monthly', value: 'monthly' },
        { label: 'Annual', value: 'annual', icon: 'e8d6' },
      ]}
    ></wi-radio-group>
  `,
};

export const InvalidInputFallbacks: Story = {
  render: () => html`
    <wi-radio-group
      label="Fallbacks"
      .items=${[
        { label: 'Valid', value: 'valid', size: 'middle' },
        { label: 'Bad size', value: 'bad-size', size: 'huge' },
        null,
      ]}
    ></wi-radio-group>
  `,
};
