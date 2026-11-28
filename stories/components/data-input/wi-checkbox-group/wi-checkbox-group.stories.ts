import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

import { wiCheckboxGroupSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

import '#components/wi-checkbox-group/wi-checkbox-group';

const meta: Meta = {
  title: 'Components/Data Input/wi-checkbox-group',
  component: 'wi-checkbox-group',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiCheckboxGroupSpec),
};

export default meta;
type Story = StoryObj;

const options = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push', icon: 'e88a' },
  { label: 'Fax (disabled)', value: 'fax', disabled: true },
];

export const GroupOptions: Story = {
  render: () => html`
    <wi-checkbox-group
      label="Notifications"
      name="notifications"
      .value=${['email']}
      .options=${options}
      @wi-value-change=${(event: CustomEvent) => console.debug(event.detail)}
    ></wi-checkbox-group>
  `,
};

export const SelectAll: Story = {
  render: () => html`
    <wi-checkbox-group
      label="Notifications (with select all)"
      name="notifications-select-all"
      select-all
      .value=${['email', 'sms']}
      .options=${options}
      @wi-value-change=${(event: CustomEvent) => console.debug(event.detail)}
    ></wi-checkbox-group>
  `,
};

export const ButtonMode: Story = {
  render: () => html`
    <wi-checkbox-group
      label="Billing"
      name="billing"
      gap="0"
      whole
      .button=${{ shape: 'capsule' }}
      .value=${['monthly']}
      .options=${[
        { label: 'Monthly', value: 'monthly' },
        { label: 'Annual', value: 'annual' },
        { label: 'Biennial', value: 'biennial', disabled: true },
      ]}
    ></wi-checkbox-group>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px;">
      ${(['small', 'middle', 'large', 'extra'] as const).map(
        (size) => html`
          <wi-checkbox-group
            label=${size}
            .optionsProps=${{ size }}
            .value=${['a']}
            .options=${[{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }]}
          ></wi-checkbox-group>
        `,
      )}
    </div>
  `,
};

export const ErrorPrompt: Story = {
  render: () => html`
    <wi-checkbox-group
      label="Interests"
      error
      prompt="Select at least one interest."
      .options=${[
        { label: 'Design', value: 'design' },
        { label: 'Engineering', value: 'engineering' },
      ]}
    ></wi-checkbox-group>
  `,
};

// ─── Destructive Testing ─────────────────────────────────────────────────────

import { renderDestructiveTestCases } from '#stories/utils';

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Empty Options',
          description:
            'No options should render an empty (but not crashing) group',
          render: () =>
            html`<wi-checkbox-group label="Empty options" .options=${[]}></wi-checkbox-group>`,
        },
        {
          name: 'Duplicate Option Values',
          description:
            'Duplicate values still render deterministically; a normalizer issue is logged',
          render: () =>
            html`<wi-checkbox-group
              label="Duplicates"
              .options=${[
                { label: 'A', value: 'dup' },
                { label: 'B', value: 'dup' },
              ]}
            ></wi-checkbox-group>`,
        },
        {
          name: 'Non-Array Value',
          description: 'A non-array value falls back to an empty selection',
          render: () =>
            html`<wi-checkbox-group
              label="Non-array value"
              .value=${'not-an-array' as unknown as string[]}
              .options=${[{ label: 'A', value: 'a' }]}
            ></wi-checkbox-group>`,
        },
        {
          name: 'Unknown Value',
          description:
            'Value entries absent from options are kept but reported as an issue',
          render: () =>
            html`<wi-checkbox-group
              label="Unknown value"
              .value=${['ghost']}
              .options=${[{ label: 'A', value: 'a' }]}
            ></wi-checkbox-group>`,
        },
        {
          name: 'All Options Disabled',
          description:
            'Select-all with every option disabled should stay unchecked and select nothing',
          render: () =>
            html`<wi-checkbox-group
              label="All disabled"
              select-all
              .options=${[
                { label: 'A', value: 'a', disabled: true },
                { label: 'B', value: 'b', disabled: true },
              ]}
            ></wi-checkbox-group>`,
        },
        {
          name: 'Invalid Gap',
          description: 'Invalid gap token should fall back to default',
          render: () =>
            html`<wi-checkbox-group
              label="Invalid gap"
              gap=${'huge' as unknown as '2'}
              .options=${[{ label: 'A', value: 'a' }]}
            ></wi-checkbox-group>`,
        },
        {
          name: 'Disabled Group + Enabled Option',
          description:
            'Group-level disabled must cascade even when an option is not itself disabled',
          render: () =>
            html`<wi-checkbox-group
              label="Disabled group"
              disabled
              .options=${[{ label: 'A', value: 'a' }]}
            ></wi-checkbox-group>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
