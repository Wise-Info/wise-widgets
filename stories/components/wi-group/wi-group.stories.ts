import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

import { WiGroupPropEnum } from '#components';
import '../../../src/components/wi-group/wi-group';

const meta: Meta = {
  title: 'Components/Layout/wi-group',
  component: 'wi-group',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    required: { control: 'boolean' },
    inline: { control: 'boolean' },
    gap: { control: 'inline-radio', options: WiGroupPropEnum.gap },
    direction: { control: 'inline-radio', options: WiGroupPropEnum.direction },
    justify: { control: 'inline-radio', options: WiGroupPropEnum.justify },
    wrap: { control: 'inline-radio', options: WiGroupPropEnum.wrap },
  },
};

export default meta;
type Story = StoryObj;

// biome-ignore lint/suspicious/noExplicitAny: Story args are framework-owned.
const Template = (args: any) => html`
  <wi-group
    .label=${args.label}
    ?required=${args.required}
    ?inline=${args.inline}
    gap=${args.gap}
    direction=${args.direction}
    justify=${args.justify}
    wrap=${args.wrap}
    .items=${[
      { kind: 'text', label: 'Text' },
      { kind: 'icon', props: { icon: 'e88a' } },
      { kind: 'button', props: { label: 'Action', type: 'minor' } },
    ]}
  ></wi-group>
`;

export const Default: Story = {
  args: {
    label: 'Tools',
    gap: '2',
    direction: 'row',
    justify: 'start',
    wrap: 'wrap',
  },
  render: Template,
};

export const SlotEscapeHatch: Story = {
  render: () => html`
    <wi-group label="Manual" gap="2">
      <button type="button">Native</button>
      <a href="https://example.com">Link</a>
    </wi-group>
  `,
};
