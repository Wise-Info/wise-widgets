import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '#components/wi-card/wi-card';

const meta: Meta = {
  title: 'Components/Data Display/wi-card',
  component: 'wi-card',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

export const ContentOnly: Story = {
  render: () => html`
    <wi-card>
      <p>Weekly service summary is available.</p>
    </wi-card>
  `,
};

export const HeaderAndFooter: Story = {
  render: () => html`
    <wi-card>
      <h3 slot="header">Workspace access</h3>
      <p>Your subscription includes access for five members.</p>
      <details slot="footer">
        <summary>View access details</summary>
        <p>Workspace administrators can invite new members.</p>
      </details>
    </wi-card>
  `,
};

export const LongContent: Story = {
  render: () => html`
    <div style="max-inline-size: 24rem">
      <wi-card>
        <h3 slot="header">Summary of updates for the community workspace</h3>
        <p>Report reference: community-workspace-weekly-report-unreviewed-items-follow-up</p>
      </wi-card>
    </div>
  `,
};
