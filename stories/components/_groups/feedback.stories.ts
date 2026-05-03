import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Feedback',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Components that report status, confirmation, loading, and errors.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => html``,
};
