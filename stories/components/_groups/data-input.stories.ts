import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Data Input',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Controls that collect, select, or edit user input.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => html``,
};
