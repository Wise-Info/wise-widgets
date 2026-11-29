import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

import { wiKeyValueSpec } from '#components/wi-key-value/spec';
import type { WiKeyValueProps } from '#components/wi-key-value/types';
import { argTypesFromSpec } from '#stories/utils';

import '#components/wi-key-value/wi-key-value';

type Args = Required<WiKeyValueProps>;

const meta: Meta<Args> = {
  title: 'Components/Data Display/wi-key-value',
  component: 'wi-key-value',
  tags: ['autodocs'],
  args: { label: 'Status', value: 'Ready', direction: 'vertical' },
  argTypes: argTypesFromSpec(wiKeyValueSpec),
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  render: ({ label, value, direction }) => html`
    <wi-key-value label=${label} .value=${value} direction=${direction}></wi-key-value>
  `,
};

export const Horizontal: Story = {
  ...Default,
  args: { label: 'Reference', value: '007', direction: 'horizontal' },
};

export const EmptyAndZero: Story = {
  render: () => html`
    <wi-key-value label="Assigned to"></wi-key-value>
    <wi-key-value label="Items" .value=${0}></wi-key-value>
  `,
};

export const RichValue: Story = {
  render: () => html`
    <wi-key-value label="Support" direction="horizontal">
      <a href="mailto:help@example.com">Email support</a>
    </wi-key-value>
  `,
};

export const LongValue: Story = {
  render: () => html`
    <div style="max-inline-size: 16rem;">
      <wi-key-value direction="horizontal"
        label="Reference" value="archive-2026-00140005001992-0123456789012345">
      </wi-key-value>
    </div>
  `,
};
