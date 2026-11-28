import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '#components/wi-grid/wi-grid';

const meta: Meta = {
  title: 'Components/Layout/wi-grid',
  component: 'wi-grid',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const ThreeColumns: Story = {
  render: () => html`
    <style>
      .grid-tile { background: var(--color-major, #3867d6); color: white; padding: 16px; border-radius: 4px; }
    </style>
    <wi-grid columns="3" gap="2" style="width: 100%">
      <div class="grid-tile">One</div><div class="grid-tile">Two</div>
      <div class="grid-tile">Three</div><div class="grid-tile">Four</div>
    </wi-grid>
  `,
};

export const GapComparison: Story = {
  render: () => html`
    <style>
      .grid-demo { display: grid; gap: 20px; }
      .grid-tile { background: var(--color-major, #3867d6); color: white; padding: 16px; }
    </style>
    <div class="grid-demo">
      <wi-grid columns="3" gap="0"><div class="grid-tile">One</div><div class="grid-tile">Two</div><div class="grid-tile">Three</div></wi-grid>
      <wi-grid columns="3" gap="3"><div class="grid-tile">One</div><div class="grid-tile">Two</div><div class="grid-tile">Three</div></wi-grid>
    </div>
  `,
};
