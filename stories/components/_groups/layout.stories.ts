import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Layout',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Layout primitives for arranging, grouping, and structuring content.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => html``,
};
