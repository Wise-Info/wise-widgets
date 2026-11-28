import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import {
  type WiButtonGroupItem,
  type WiButtonProps,
  WiGroupPropEnum,
} from '#components';

import '#components/wi-button-group';

const defaultItems: WiButtonGroupItem[] = [
  { label: 'Back', icon: 'e5c4' },
  { label: 'Save', value: 'save', type: 'major', usage: 'safe', icon: 'e161' },
  { label: 'Delete', value: 'delete', usage: 'danger', icon: 'e872' },
];

const segmentedItems: WiButtonGroupItem[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week', type: 'major' },
  { label: 'Month', value: 'month' },
];

const meta: Meta = {
  title: 'Components/General/wi-button-group',
  component: 'wi-button-group',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Optional group label.',
      table: { category: 'Props', type: { summary: 'string' } },
    },
    required: {
      control: 'boolean',
      description: 'Marks the group label as required.',
      table: { category: 'Props', type: { summary: 'boolean' } },
    },
    inline: {
      control: 'boolean',
      description: 'Use inline-flex host layout.',
      table: { category: 'Props', type: { summary: 'boolean' } },
    },
    gap: {
      control: 'inline-radio',
      options: WiGroupPropEnum.gap,
      description: 'Shared group gap token.',
      table: {
        category: 'Props',
        type: { summary: WiGroupPropEnum.gap.join(' | ') },
      },
    },
    direction: {
      control: 'inline-radio',
      options: WiGroupPropEnum.direction,
      description: 'Flex direction for buttons.',
      table: {
        category: 'Props',
        type: { summary: WiGroupPropEnum.direction.join(' | ') },
      },
    },
    justifyContent: {
      control: 'inline-radio',
      options: WiGroupPropEnum.justify,
      description: 'Main-axis alignment.',
      table: {
        category: 'Props',
        type: { summary: WiGroupPropEnum.justify.join(' | ') },
      },
    },
    wrap: {
      control: 'inline-radio',
      options: WiGroupPropEnum.wrap,
      description: 'Flex wrapping behavior.',
      table: {
        category: 'Props',
        type: { summary: WiGroupPropEnum.wrap.join(' | ') },
      },
    },
    items: {
      control: 'object',
      description: 'Button item props. Item props override itemsProps.',
      table: { category: 'Props', type: { summary: 'WiButtonGroupItem[]' } },
    },
    itemsProps: {
      control: 'object',
      description: 'Shared button props applied before item-specific props.',
      table: { category: 'Props', type: { summary: 'Partial<WiButtonProps>' } },
    },
    whole: {
      control: 'boolean',
      description: 'Fuse adjacent buttons into a segmented control.',
      table: { category: 'Props', type: { summary: 'boolean' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disable every button in the group.',
      table: { category: 'Props', type: { summary: 'boolean' } },
    },
    '--wi-group-gap': {
      control: 'text',
      description: 'Resolved group gap consumed by the inner flex layout.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<length>' },
        defaultValue: { summary: 'from gap token' },
      },
    },
    '--border-radius': {
      control: 'text',
      description: 'Shared border radius consumed by child buttons.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<length>' },
        defaultValue: { summary: 'button shape token' },
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const storySource = (code: string) => ({
  docs: {
    source: {
      code,
    },
  },
});

// biome-ignore lint/suspicious/noExplicitAny: Story args are framework-owned.
const Template = (args: any) => html`
  <wi-button-group
    .label=${args.label}
    ?required=${args.required}
    ?inline=${args.inline}
    gap=${ifDefined(args.gap)}
    direction=${ifDefined(args.direction)}
    justify-content=${ifDefined(args.justifyContent)}
    wrap=${ifDefined(args.wrap)}
    .items=${args.items}
    .itemsProps=${args.itemsProps}
    ?whole=${args.whole}
    ?disabled=${args.disabled}
  ></wi-button-group>
`;

export const Default: Story = {
  args: {
    label: 'Actions',
    gap: '2',
    direction: 'row',
    justifyContent: 'start',
    wrap: 'nowrap',
    itemsProps: {
      size: 'small',
      type: 'minor',
    } satisfies Partial<WiButtonProps>,
    items: defaultItems,
  },
  render: Template,
  parameters: {
    docs: {
      source: {
        code: `<wi-button-group
  label="Actions"
  gap="2"
  direction="row"
  justify-content="start"
  wrap="wrap"
  .itemsProps={{ size: 'small', type: 'minor' }}
  .items={[
    { label: 'Back', icon: 'e5c4' },
    { label: 'Save', value: 'save', type: 'major', usage: 'safe', icon: 'e161' },
    { label: 'Delete', value: 'delete', usage: 'danger', icon: 'e872' },
  ]}
></wi-button-group>`,
      },
    },
  },
};

export const Items: Story = {
  parameters: storySource(`<wi-button-group
  label="Actions"
  .itemsProps=\${{ size: 'small', type: 'minor' }}
  .items=\${defaultItems}
></wi-button-group>`),
  render: () => html`
    <wi-button-group
      label="Actions"
      .itemsProps=${{ size: 'small', type: 'minor' }}
      .items=${defaultItems}
    ></wi-button-group>
  `,
};

export const Segmented: Story = {
  parameters: storySource(`<wi-button-group
  gap="0"
  whole
  .itemsProps=\${{ size: 'small', type: 'minor', shape: 'rounded' }}
  .items=\${segmentedItems}
></wi-button-group>`),
  render: () => html`
    <wi-button-group
      gap="0"
      whole
      .itemsProps=${{ size: 'small', type: 'minor', shape: 'rounded' }}
      .items=${segmentedItems}
    ></wi-button-group>
  `,
};

export const Layout: Story = {
  parameters: storySource(`<div style="display: grid; gap: 16px;">
  <wi-button-group
    label="Row"
    gap="2"
    .itemsProps=\${{ type: 'minor', size: 'small' }}
    .items=\${segmentedItems}
  ></wi-button-group>
  <wi-button-group
    label="Column"
    direction="column"
    gap="1"
    .itemsProps=\${{ type: 'minor', size: 'small' }}
    .items=\${segmentedItems}
  ></wi-button-group>
</div>`),
  render: () => html`
    <div style="display: grid; gap: 16px;">
      <wi-button-group
        label="Row"
        gap="2"
        .itemsProps=${{ type: 'minor', size: 'small' }}
        .items=${segmentedItems}
      ></wi-button-group>
      <wi-button-group
        label="Column"
        direction="column"
        gap="1"
        .itemsProps=${{ type: 'minor', size: 'small' }}
        .items=${segmentedItems}
      ></wi-button-group>
    </div>
  `,
};

export const States: Story = {
  parameters: storySource(`<div style="display: grid; gap: 16px;">
  <wi-button-group
    label="Enabled"
    .itemsProps=\${{ type: 'minor', size: 'small' }}
    .items=\${defaultItems}
  ></wi-button-group>
  <wi-button-group
    label="Disabled"
    disabled
    .itemsProps=\${{ type: 'minor', size: 'small' }}
    .items=\${defaultItems}
  ></wi-button-group>
</div>`),
  render: () => html`
    <div style="display: grid; gap: 16px;">
      <wi-button-group
        label="Enabled"
        .itemsProps=${{ type: 'minor', size: 'small' }}
        .items=${defaultItems}
      ></wi-button-group>
      <wi-button-group
        label="Disabled"
        disabled
        .itemsProps=${{ type: 'minor', size: 'small' }}
        .items=${defaultItems}
      ></wi-button-group>
    </div>
  `,
};

export const ItemOverrides: Story = {
  parameters: storySource(`<wi-button-group
  label="Mixed"
  .itemsProps=\${{ type: 'minor', size: 'small', shape: 'rounded' }}
  .items=\${[
    { label: 'Default' },
    { label: 'Primary', type: 'major', usage: 'safe' },
    { label: 'Disabled', disabled: true },
    { label: 'Icon only', icon: 'e88a', iconOnly: true },
  ]}
></wi-button-group>`),
  render: () => html`
    <wi-button-group
      label="Mixed"
      .itemsProps=${{ type: 'minor', size: 'small', shape: 'rounded' }}
      .items=${[
        { label: 'Default' },
        { label: 'Primary', type: 'major', usage: 'safe' },
        { label: 'Disabled', disabled: true },
        { label: 'Icon only', icon: 'e88a', iconOnly: true },
      ]}
    ></wi-button-group>
  `,
};
