import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import '../../../src/components/wi-button/wi-button';
import { WiButtonPropEnum } from '#components';

const meta: Meta = {
  title: 'Components/wi-button',
  component: 'wi-button',
  argTypes: {
    label: { control: 'text', description: 'Button label text' },
    element: {
      control: 'inline-radio',
      options: WiButtonPropEnum.element,
      description: 'HTML element type (button|a)',
    },
    href: {
      control: 'text',
      description: 'Hyperlink (forces rendering as anchor)',
    },
    target: {
      control: 'inline-radio',
      options: WiButtonPropEnum.target,
      description: 'Link target',
    },
    type: {
      control: 'inline-radio',
      options: WiButtonPropEnum.type,
      description: 'Button type',
    },
    shape: {
      control: 'inline-radio',
      options: WiButtonPropEnum.shape,
      description: 'Button shape',
    },
    size: {
      control: 'inline-radio',
      options: WiButtonPropEnum.size,
      description: 'Button size',
    },
    state: {
      control: 'inline-radio',
      options: WiButtonPropEnum.state,
      description: 'Button state',
    },
    usage: {
      control: 'inline-radio',
      options: WiButtonPropEnum.usage,
      description: 'Context usage',
    },
    disabled: { control: 'boolean', description: 'Disable button' },
    block: { control: 'boolean', description: 'Take full width' },
    autoFocus: { control: 'boolean' },
    icon: { control: 'text' },
    iconPosition: {
      control: 'inline-radio',
      options: WiButtonPropEnum.iconPosition,
    },
    iconOnly: { control: 'boolean' },
    textTransform: {
      control: 'inline-radio',
      options: ['none', 'capitalize', 'uppercase', 'lowercase'],
    },
  },
};

export default meta;
type Story = StoryObj;

// Helper to spread args, since lit needs explicit bindings for boolean properties
// biome-ignore lint/suspicious/noExplicitAny: <>
const Template = (args: any) => html`
  <wi-button
    .label=${args.label || ''}
    element=${ifDefined(args.element)}
    href=${ifDefined(args.href)}
    target=${ifDefined(args.target)}
    type=${ifDefined(args.type)}
    shape=${ifDefined(args.shape)}
    size=${ifDefined(args.size)}
    state=${ifDefined(args.state)}
    usage=${ifDefined(args.usage)}
    ?disabled=${args.disabled}
    ?block=${args.block}
    ?autoFocus=${args.autoFocus}
    .icon=${args.icon}
    icon-position=${ifDefined(args.iconPosition)}
    ?icon-only=${args.iconOnly}
    text-transform=${ifDefined(args.textTransform)}
  >${args.slotContent || ''}</wi-button>
`;

export const Default: Story = {
  args: {
    label: 'Button',
  },
  render: Template,
};

export const Types: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <wi-button type="text">Text</wi-button>
      <wi-button type="minor">Minor</wi-button>
      <wi-button type="major">Major</wi-button>
      <wi-button type="reset">Reset</wi-button>
      <wi-button type="button">Button</wi-button>
      <wi-button type="submit">Submit</wi-button>
    </div>
  `,
};

export const Shapes: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
      <wi-button type="minor" shape="rectangle">Rectangle</wi-button>
      <wi-button type="minor" shape="rounded">Rounded</wi-button>
      <wi-button type="minor" shape="capsule">Capsule</wi-button>
      <wi-button type="minor" shape="line">Line</wi-button>
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <wi-button type="major" shape="rectangle">Rectangle</wi-button>
      <wi-button type="major" shape="rounded">Rounded</wi-button>
      <wi-button type="major" shape="capsule">Capsule</wi-button>
      <wi-button type="major" shape="line">Line</wi-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <wi-button size="micro">Micro</wi-button>
      <wi-button size="mini">Mini</wi-button>
      <wi-button size="small">Small</wi-button>
      <wi-button size="middle">Middle</wi-button>
      <wi-button size="large">Large</wi-button>
      <wi-button size="extra">Extra</wi-button>
      <wi-button size="macro">Macro</wi-button>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
      <wi-button type="minor" state="inactive">Inactive</wi-button>
      <wi-button type="minor" state="default">Default</wi-button>
      <wi-button type="minor" state="active">Active</wi-button>
      <wi-button type="minor" state="running">Running</wi-button>
      <wi-button type="minor" state="disabled">Disabled</wi-button>
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <wi-button type="major" state="inactive">Inactive</wi-button>
      <wi-button type="major" state="default">Default</wi-button>
      <wi-button type="major" state="active">Active</wi-button>
      <wi-button type="major" state="running">Running</wi-button>
      <wi-button type="major" state="disabled">Disabled</wi-button>
    </div>
  `,
};

export const Usage: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
      <wi-button type="minor" usage="muted">Muted</wi-button>
      <wi-button type="minor" usage="normal">Normal</wi-button>
      <wi-button type="minor" usage="safe">Safe</wi-button>
      <wi-button type="minor" usage="notice">Notice</wi-button>
      <wi-button type="minor" usage="caution">Caution</wi-button>
      <wi-button type="minor" usage="danger">Danger</wi-button>
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <wi-button type="major" usage="muted">Muted</wi-button>
      <wi-button type="major" usage="normal">Normal</wi-button>
      <wi-button type="major" usage="safe">Safe</wi-button>
      <wi-button type="major" usage="notice">Notice</wi-button>
      <wi-button type="major" usage="caution">Caution</wi-button>
      <wi-button type="major" usage="danger">Danger</wi-button>
    </div>
  `,
};

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <wi-button icon="f337" type="minor">Icon Start</wi-button>
      <wi-button icon="e879" icon-position="end" type="minor">Icon End</wi-button>
      <wi-button icon="f337" type="minor" icon-only label="Only Icon"></wi-button>
    </div>
  `,
};

export const Block: Story = {
  render: () => html`
    <div style="width: 80%;">
      <wi-button block>Block Button</wi-button>
    </div>
  `,
};

export const SlotVsLabel: Story = {
  render: () => html`
    <wi-button label="This is tooltip label">This is Slot Text!</wi-button>
  `,
};

export const Anchor: Story = {
  render: () => html`
    <wi-button href="https://example.com" target="_blank" type="minor">Go to Example.com</wi-button>
  `,
};
