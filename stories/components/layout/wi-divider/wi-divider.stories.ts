import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { wiDividerSpec } from '#components';
import { argTypesFromSpec, renderDestructiveTestCases } from '#stories/utils';

import '#components/wi-divider/wi-divider';

const meta: Meta = {
  title: 'Components/Layout/wi-divider',
  component: 'wi-divider',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiDividerSpec),
};

export default meta;
type Story = StoryObj;

// biome-ignore lint/suspicious/noExplicitAny: <>
const Template = (args: any) => html`
  <wi-divider
    direction=${ifDefined(args.direction)}
    label=${ifDefined(args.label)}
    label-position=${ifDefined(args.labelPosition)}
    line-style=${ifDefined(args.lineStyle)}
    spacing=${ifDefined(args.spacing)}
    usage=${ifDefined(args.usage)}
  ></wi-divider>
`;

export const Default: Story = {
  render: Template,
};

export const Directions: Story = {
  render: () => html`
    <h3 style="margin: 0 0 8px; font-size: 0.875rem;">Horizontal (block)</h3>
    <div style="border:1px solid #ddd; padding: 16px; border-radius: 4px;">
      <p>Content above</p>
      <wi-divider direction="horizontal"></wi-divider>
      <p>Content below</p>
    </div>
    <h3 style="margin: 16px 0 8px; font-size: 0.875rem;">Vertical (inline flex)</h3>
    <div style="display:flex; align-items:center; border:1px solid #ddd; padding: 16px; border-radius: 4px; height: 64px;">
      <span>Left item</span>
      <wi-divider direction="vertical"></wi-divider>
      <span>Middle item</span>
      <wi-divider direction="vertical"></wi-divider>
      <span>Right item</span>
    </div>
  `,
};

export const LineStyles: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column; gap: 8px;">
      <wi-divider line-style="solid"></wi-divider>
      <wi-divider line-style="dashed"></wi-divider>
      <wi-divider line-style="dotted"></wi-divider>
    </div>
  `,
};

export const LabelPositions: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column; gap: 8px;">
      <wi-divider label="Start" label-position="start"></wi-divider>
      <wi-divider label="Center" label-position="center"></wi-divider>
      <wi-divider label="End" label-position="end"></wi-divider>
    </div>
  `,
};

export const Spacing: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column;">
      <p>spacing=0</p>
      <wi-divider spacing="0"></wi-divider>
      <p>spacing=1</p>
      <wi-divider spacing="1"></wi-divider>
      <p>spacing=2 (default)</p>
      <wi-divider spacing="2"></wi-divider>
      <p>spacing=3</p>
      <wi-divider spacing="3"></wi-divider>
      <p>spacing=4</p>
      <wi-divider spacing="4"></wi-divider>
    </div>
  `,
};

export const Usage: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column; gap: 8px;">
      <wi-divider usage="normal" label="normal"></wi-divider>
      <wi-divider usage="muted" label="muted"></wi-divider>
      <wi-divider usage="safe" label="safe"></wi-divider>
      <wi-divider usage="notice" label="notice"></wi-divider>
      <wi-divider usage="caution" label="caution"></wi-divider>
      <wi-divider usage="danger" label="danger"></wi-divider>
    </div>
  `,
};

export const ToolbarComposition: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap: 4px; padding: 8px; border:1px solid #ddd; border-radius: 4px;">
      <wi-button type="minor" size="small">Cut</wi-button>
      <wi-button type="minor" size="small">Copy</wi-button>
      <wi-divider direction="vertical" spacing="0"></wi-divider>
      <wi-button type="minor" size="small">Paste</wi-button>
      <wi-divider direction="vertical" spacing="0"></wi-divider>
      <wi-button type="minor" size="small" icon="e8e1" icon-only label="Settings"></wi-button>
    </div>
  `,
};

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Empty Label',
          description: 'Divider with empty label should render plain line',
          render: () => html`<wi-divider label=""></wi-divider>`,
        },
        {
          name: 'Very Long Label',
          description:
            'Extremely long label text should not crash or break layout',
          render: () =>
            html`<wi-divider .label=${'A'.repeat(200)}></wi-divider>`,
        },
        {
          name: 'Special Characters',
          description: 'Unicode and symbols in label should render safely',
          render: () =>
            html`<wi-divider label="特殊字符 & émojis 🚀 !@#$%"></wi-divider>`,
        },
        {
          name: 'Invalid Direction',
          description: 'Invalid direction should fall back to horizontal',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-divider .direction=${'diagonal' as any}></wi-divider>`,
        },
        {
          name: 'Invalid Line Style',
          description: 'Invalid line style should fall back to solid',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-divider .lineStyle=${'groove' as any}></wi-divider>`,
        },
        {
          name: 'Invalid Spacing',
          description: 'Invalid spacing should fall back to 2',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-divider .spacing=${'xs' as any}></wi-divider>`,
        },
        {
          name: 'Invalid Label Position',
          description: 'Invalid label position should fall back to center',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-divider label="Test" .labelPosition=${'top' as any}></wi-divider>`,
        },
        {
          name: 'Invalid Usage',
          description: 'Invalid usage should fall back to normal',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-divider .usage=${'bad' as any}></wi-divider>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
