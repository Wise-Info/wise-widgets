import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Data Display',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Components for presenting structured data and read-only information.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => html``,
};
