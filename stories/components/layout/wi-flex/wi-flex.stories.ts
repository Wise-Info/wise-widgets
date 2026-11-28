import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { wiFlexSpec } from '#components';
import { argTypesFromSpec, renderDestructiveTestCases } from '#stories/utils';

import '#components/wi-flex/wi-flex';
import '#components/wi-button/wi-button';
import '#components/wi-divider/wi-divider';

const meta: Meta = {
  title: 'Components/Layout/wi-flex',
  component: 'wi-flex',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiFlexSpec),
};

export default meta;
type Story = StoryObj;

// Colored placeholder boxes for visual demos
const box = (label: string, color: string) =>
  html`<div style="padding:12px 16px; background:${color}; color:#fff; border-radius:4px; font-size:13px; font-weight:500; white-space:nowrap;">${label}</div>`;

const Box1 = box('A', '#6B3EA7');
const Box2 = box('B', '#3867D6');
const Box3 = box('C', '#13874A');
const Box4 = box('D', '#C39024');
const Box5 = box('E', '#F01941');

// biome-ignore lint/suspicious/noExplicitAny: <>
const Template = (args: any) => html`
  <wi-flex
    direction=${ifDefined(args.direction)}
    gap=${ifDefined(args.gap)}
    align-items=${ifDefined(args.alignItems)}
    justify-content=${ifDefined(args.justifyContent)}
    wrap=${ifDefined(args.wrap)}
    ?inline=${args.inline}
    ?full-width=${args.fullWidth}
    style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:60px;"
  >
    ${Box1}${Box2}${Box3}
  </wi-flex>
`;

export const Default: Story = {
  render: Template,
};

export const Direction: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">row (default)</h3>
    <wi-flex direction="row" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">row-reverse</h3>
    <wi-flex direction="row-reverse" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">column</h3>
    <wi-flex direction="column" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">column-reverse</h3>
    <wi-flex direction="column-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
  `,
};

export const Gap: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=0</h3>
    <wi-flex gap="0" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=1</h3>
    <wi-flex gap="1" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=2 (default)</h3>
    <wi-flex gap="2" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=3</h3>
    <wi-flex gap="3" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=4</h3>
    <wi-flex gap="4" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
  `,
};

export const Align: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=start</h3>
    <wi-flex align-items="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
      ${Box1}${box('Tall', '#8854D0')}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=center</h3>
    <wi-flex align-items="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
      ${Box1}${box('Tall', '#8854D0')}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=end</h3>
    <wi-flex align-items="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
      ${Box1}${box('Tall', '#8854D0')}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=stretch (default)</h3>
    <wi-flex align-items="stretch" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
      ${Box1}${box('Stretched', '#8854D0')}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=baseline</h3>
    <wi-flex align-items="baseline" style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
      ${Box1}${box('Big Text', '#8854D0')}${Box3}
    </wi-flex>
  `,
};

export const Justify: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=start (default)</h3>
    <wi-flex justify-content="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=center</h3>
    <wi-flex justify-content="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=end</h3>
    <wi-flex justify-content="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-between</h3>
    <wi-flex justify-content="space-between" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-around</h3>
    <wi-flex justify-content="space-around" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-evenly</h3>
    <wi-flex justify-content="space-evenly" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
      ${Box1}${Box2}${Box3}
    </wi-flex>
  `,
};

export const Wrap: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=nowrap (default)</h3>
    <wi-flex wrap="nowrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap</h3>
    <wi-flex wrap="wrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
    <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap-reverse</h3>
    <wi-flex wrap="wrap-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
      ${Box1}${Box2}${Box3}${Box4}${Box5}
    </wi-flex>
  `,
};

export const InlineAndBlock: Story = {
  render: () => html`
    <h3 style="margin:0 0 4px; font-size:0.875rem;">inline (inline-flex)</h3>
    <div>Some text <wi-flex inline gap="1" style="vertical-align:middle; border:1px dashed #ccc; border-radius:4px; padding:4px;">${Box1}${Box2}</wi-flex> more text flowing inline.</div>
    <h3 style="margin:16px 0 4px; font-size:0.875rem;">full-width (width: 100%)</h3>
    <wi-flex full-width gap="2" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">${Box1}${Box2}${Box3}</wi-flex>
  `,
};

export const ToolbarComposition: Story = {
  render: () => html`
    <wi-flex inline align-items="center" gap="1" style="padding:8px; border:1px solid #ddd; border-radius:6px;">
      <wi-button type="minor" size="small">Undo</wi-button>
      <wi-button type="minor" size="small">Redo</wi-button>
      <wi-divider direction="vertical" spacing="0"></wi-divider>
      <wi-button type="minor" size="small" icon="e8e1" icon-only label="Bold"></wi-button>
      <wi-button type="minor" size="small" icon="e8e2" icon-only label="Italic"></wi-button>
      <wi-divider direction="vertical" spacing="0"></wi-divider>
      <wi-button type="major" size="small">Save</wi-button>
    </wi-flex>
  `,
};

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Empty Slots',
          description: 'wi-flex with no children should render gracefully',
          render: () =>
            html`<wi-flex style="padding:8px; border:1px dashed #ccc;"></wi-flex>`,
        },
        {
          name: 'Invalid Direction',
          description: 'Invalid direction should fall back to row',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-flex .direction=${'diagonal' as any}>${Box1}</wi-flex>`,
        },
        {
          name: 'Invalid Gap',
          description: 'Invalid gap should fall back to 2',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-flex .gap=${'xs' as any}>${Box1}${Box2}</wi-flex>`,
        },
        {
          name: 'Invalid Align',
          description: 'Invalid align should fall back to stretch',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-flex .alignItems=${'top' as any}>${Box1}</wi-flex>`,
        },
        {
          name: 'Invalid Justify',
          description: 'Invalid justify should fall back to start',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-flex .justifyContent=${'left' as any}>${Box1}${Box2}</wi-flex>`,
        },
        {
          name: 'Invalid Wrap',
          description: 'Invalid wrap should fall back to nowrap',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-flex .wrap=${'auto' as any}>${Box1}${Box2}${Box3}${Box4}${Box5}</wi-flex>`,
        },
        {
          name: 'Nested wi-flex',
          description: 'Nested wi-flex containers should work',
          render: () => html`
            <wi-flex direction="column" gap="1" style="padding:8px; border:1px dashed #ccc;">
              ${Box1}
              <wi-flex direction="row" gap="1" style="padding:4px; border:1px solid #eee;">${Box2}${Box3}</wi-flex>
            </wi-flex>
          `,
        },
        {
          name: 'Many Children',
          description: 'Many children should not break layout',
          render: () => html`
            <wi-flex gap="1" wrap="wrap" style="padding:8px; border:1px dashed #ccc;">
              ${Box1}${Box2}${Box3}${Box4}${Box5}${box('F', '#6B3EA7')}${box('G', '#3867D6')}${box('H', '#13874A')}
            </wi-flex>
          `,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
