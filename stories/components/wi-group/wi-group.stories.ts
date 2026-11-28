import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

import { WiGroupPropEnum } from '#components';
import '#components/wi-group/wi-group';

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
    alignItems: { control: 'inline-radio', options: WiGroupPropEnum.alignItems },
    justifyContent: { control: 'inline-radio', options: WiGroupPropEnum.justifyContent },
    justifyItems: { control: 'inline-radio', options: WiGroupPropEnum.justifyItems },
    layout: { control: 'inline-radio', options: WiGroupPropEnum.layout },
    columns: { control: 'select', options: WiGroupPropEnum.columns },
    fullWidth: { control: 'boolean' },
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
    align-items=${args.alignItems}
    justify-content=${args.justifyContent}
    justify-items=${args.justifyItems}
    layout=${args.layout}
    columns=${args.columns}
    ?full-width=${args.fullWidth}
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
    alignItems: 'stretch',
    justifyContent: 'start',
    justifyItems: 'stretch',
    layout: 'flex',
    columns: '1',
    wrap: 'nowrap',
  },
  render: Template,
};

export const Children: Story = {
  render: () => html`
    <wi-group label="Manual" gap="2">
      <button type="button">Native</button>
      <a href="https://example.com">Link</a>
    </wi-group>
  `,
};

export const GridLayout: Story = {
  render: () => html`
    <wi-group label="Related items" layout="grid" columns="2" gap="1" style="width: 100%">
      <span>First item</span><span>Second item</span>
      <span>Third item</span><span>Fourth item</span>
    </wi-group>
  `,
};
