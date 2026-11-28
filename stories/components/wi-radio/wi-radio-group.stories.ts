import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

import '#components/wi-radio-group';

const options = [
  { label: 'Basic', value: 'basic' },
  { label: 'Pro', value: 'pro', icon: 'e8d6' },
  { label: 'Enterprise', value: 'enterprise', disabled: true },
];

const meta: Meta = {
  title: 'Components/Data Input/wi-radio-group',
  component: 'wi-radio-group',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const GroupItems: Story = {
  render: () => html`
    <wi-radio-group
      label="Plan"
      name="plan"
      .value=${'pro'}
      .options=${options}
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
      .options=${[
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
      .options=${[
        { label: 'Valid', value: 'valid', size: 'middle' },
        { label: 'Bad size', value: 'bad-size', size: 'huge' },
        null,
      ]}
    ></wi-radio-group>
  `,
};
