import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WiButtonDefaults, WiButtonPropEnum } from '#components';

import '#components/wi-button/wi-button';

const meta: Meta = {
  title: 'Components/General/wi-button',
  component: 'wi-button',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Button label text',
      table: {
        category: 'Props',
        type: { summary: 'string' },
        defaultValue: { summary: `'${WiButtonDefaults.label}'` },
      },
    },
    element: {
      control: 'inline-radio',
      options: WiButtonPropEnum.element,
      description: 'HTML element type (button|a)',
      table: {
        category: 'Props',
        type: { summary: "'button' | 'a'" },
        defaultValue: { summary: `'${WiButtonDefaults.element}'` },
      },
    },
    href: {
      control: 'text',
      description: 'Hyperlink (forces rendering as anchor)',
      table: { category: 'Props', type: { summary: 'string' } },
    },
    target: {
      control: 'inline-radio',
      options: WiButtonPropEnum.target,
      description: 'Link target',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.target.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.target}'` },
      },
    },
    type: {
      control: 'inline-radio',
      options: WiButtonPropEnum.type,
      description: 'Button type',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.type.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.type}'` },
      },
    },
    shape: {
      control: 'inline-radio',
      options: WiButtonPropEnum.shape,
      description: 'Button shape',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.shape.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.shape}'` },
      },
    },
    size: {
      control: 'inline-radio',
      options: WiButtonPropEnum.size,
      description: 'Button size',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.size.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.size}'` },
      },
    },
    state: {
      control: 'inline-radio',
      options: WiButtonPropEnum.state,
      description: 'Button state',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.state.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.state}'` },
      },
    },
    usage: {
      control: 'inline-radio',
      options: WiButtonPropEnum.usage,
      description: 'Context usage',
      table: {
        category: 'Props',
        type: { summary: WiButtonPropEnum.usage.join(' | ') },
        defaultValue: { summary: `'${WiButtonDefaults.usage}'` },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disable button',
      table: {
        category: 'Props',
        type: { summary: 'boolean' },
        defaultValue: { summary: String(WiButtonDefaults.disabled) },
      },
    },
    block: {
      control: 'boolean',
      description: 'Take full width',
      table: {
        category: 'Props',
        type: { summary: 'boolean' },
        defaultValue: { summary: String(WiButtonDefaults.block) },
      },
    },
    autoFocus: {
      control: 'boolean',
      table: {
        category: 'Props',
        type: { summary: 'boolean' },
        defaultValue: { summary: String(WiButtonDefaults.autoFocus) },
      },
    },
    icon: {
      control: 'text',
      table: { category: 'Props', type: { summary: 'string | WiIconProps' } },
    },
    iconPosition: {
      control: 'inline-radio',
      options: WiButtonPropEnum.iconPosition,
      table: {
        category: 'Props',
        type: { summary: "'start' | 'end'" },
        defaultValue: { summary: `'${WiButtonDefaults.iconPosition}'` },
      },
    },
    iconOnly: {
      control: 'boolean',
      table: {
        category: 'Props',
        type: { summary: 'boolean' },
        defaultValue: { summary: String(WiButtonDefaults.iconOnly) },
      },
    },
    textTransform: {
      control: 'inline-radio',
      options: ['none', 'capitalize', 'uppercase', 'lowercase'],
      table: {
        category: 'Props',
        type: { summary: "'none' | 'capitalize' | 'uppercase' | 'lowercase'" },
      },
    },
    '--size': {
      control: 'text',
      description: 'Shared size custom property consumed by the button height.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<length>' },
        defaultValue: { summary: 'from size token' },
      },
    },
    '--button-color': {
      control: 'color',
      description: 'Button foreground and outline color.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<color>' },
        defaultValue: { summary: 'usage/type token' },
      },
    },
    '--border-radius': {
      control: 'text',
      description: 'Shared border radius override.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<length>' },
        defaultValue: { summary: 'shape token' },
      },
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
    <div class="storybook-demo-row">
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
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-button type="minor" shape="rectangle">Rectangle</wi-button>
      <wi-button type="minor" shape="rounded">Rounded</wi-button>
      <wi-button type="minor" shape="capsule">Capsule</wi-button>
      <wi-button type="minor" shape="line">Line</wi-button>
    </div>
    <div class="storybook-demo-row">
      <wi-button type="major" shape="rectangle">Rectangle</wi-button>
      <wi-button type="major" shape="rounded">Rounded</wi-button>
      <wi-button type="major" shape="capsule">Capsule</wi-button>
      <wi-button type="major" shape="line">Line</wi-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center">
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
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-button type="minor" state="inactive">Inactive</wi-button>
      <wi-button type="minor" state="default">Default</wi-button>
      <wi-button type="minor" state="active">Active</wi-button>
      <wi-button type="minor" state="running">Running</wi-button>
      <wi-button type="minor" state="disabled">Disabled</wi-button>
    </div>
    <div class="storybook-demo-row">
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
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-button type="minor" usage="muted">Muted</wi-button>
      <wi-button type="minor" usage="normal">Normal</wi-button>
      <wi-button type="minor" usage="safe">Safe</wi-button>
      <wi-button type="minor" usage="notice">Notice</wi-button>
      <wi-button type="minor" usage="caution">Caution</wi-button>
      <wi-button type="minor" usage="danger">Danger</wi-button>
    </div>
    <div class="storybook-demo-row">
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
    <div class="storybook-demo-row storybook-demo-row--center">
      <wi-button icon="f337" type="minor">Icon Start</wi-button>
      <wi-button icon="e879" icon-position="end" type="minor">Icon End</wi-button>
      <wi-button icon="f337" type="minor" icon-only label="Only Icon"></wi-button>
    </div>
  `,
};

export const Block: Story = {
  render: () => html`
    <div class="storybook-demo-block">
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

// ─── Destructive Testing ─────────────────────────────────────────────────────

import { renderDestructiveTestCases } from '#stories/utils';

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Empty Label',
          description: 'Button with empty label should render without crashing',
          render: () => html`<wi-button label=""></wi-button>`,
        },
        {
          name: 'Undefined Label',
          description: 'Undefined label should fall back gracefully',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .label=${undefined as any}></wi-button>`,
        },
        {
          name: 'Very Long Label',
          description: 'Extremely long text should not crash or break layout',
          render: () => html`<wi-button .label=${'A'.repeat(200)}></wi-button>`,
        },
        {
          name: 'Special Characters',
          description: 'Unicode, emojis and symbols should render safely',
          render: () =>
            html`<wi-button label="特殊字符 & émojis 🚀 !@#$%"></wi-button>`,
        },
        {
          name: 'HTML Injection Attempt',
          description: 'Label containing HTML tags should be escaped',
          render: () =>
            html`<wi-button label="<script>alert('xss')</script>"></wi-button>`,
        },
        {
          name: 'Invalid Type',
          description: 'Invalid type should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .type=${'invalid-type' as any}>Invalid type</wi-button>`,
        },
        {
          name: 'Invalid Shape',
          description: 'Invalid shape should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .shape=${'pill' as any}>Invalid shape</wi-button>`,
        },
        {
          name: 'Invalid Size',
          description: 'Invalid size should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .size=${'huge' as any}>Invalid size</wi-button>`,
        },
        {
          name: 'Invalid State',
          description: 'Invalid state should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .state=${'busy' as any}>Invalid state</wi-button>`,
        },
        {
          name: 'Invalid Usage',
          description: 'Invalid usage should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-button .usage=${'bad' as any}>Invalid usage</wi-button>`,
        },
        {
          name: 'Conflicting Props (element="button" + href)',
          description:
            'href wins — should render as anchor despite element="button"',
          render: () =>
            html`<wi-button element="button" href="https://example.com" type="minor">Conflicting props</wi-button>`,
        },
        {
          name: 'Anchor Without href',
          description:
            'element="a" with no href should render without crashing',
          render: () => html`<wi-button element="a">No href</wi-button>`,
        },
        {
          name: 'Disabled Anchor Suppresses href',
          description: 'Disabled anchor must not expose a navigable href',
          render: () =>
            html`<wi-button href="https://example.com" disabled type="minor">Disabled anchor</wi-button>`,
        },
        {
          name: 'Icon on Micro Size',
          description: 'Icon with micro size — unsupported pairing',
          render: () =>
            html`<wi-button icon="e7fd" size="micro">Micro + icon</wi-button>`,
        },
        {
          name: 'Icon on Mini Size',
          description: 'Icon with mini size — unsupported pairing',
          render: () =>
            html`<wi-button icon="e7fd" size="mini">Mini + icon</wi-button>`,
        },
        {
          name: 'Icon-Only Without Label',
          description:
            'Icon-only button without label loses its accessible name (a11y risk)',
          render: () => html`<wi-button icon="f337" icon-only></wi-button>`,
        },
        {
          name: 'Disabled + Running State',
          description:
            'Disabled button in running state should remain disabled',
          render: () =>
            html`<wi-button disabled state="running">Disabled + Running</wi-button>`,
        },
        {
          name: 'Target Without href',
          description:
            'target prop without href should render as button, not anchor',
          render: () =>
            html`<wi-button target="_blank">Target, no href</wi-button>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
