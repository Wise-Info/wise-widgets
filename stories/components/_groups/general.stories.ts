import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/General',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'General purpose primitives and actions such as icon, button, and button group.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => html``,
};
