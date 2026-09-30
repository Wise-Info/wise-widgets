import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { normalizeWiIconProps, WiIconPropEnum } from '#components';
import '#components/wi-button/wi-button';
import '#components/wi-icon/wi-icon';
import { renderDestructiveTestCases } from '../../utils/destructive-test-cases';

const iconSamples = ['e88a', 'e5ca', 'e8b6', 'e87c', 'e14c', 'e863'];
const sizeRows = [
  ['inherit', '1em'],
  ['micro', '12px'],
  ['mini', '14px'],
  ['small', '16px'],
  ['middle', '24px'],
  ['large', '32px'],
  ['extra', '48px'],
  ['macro', '64px'],
] as const;
const weightRows = [
  ['100', 'thin'],
  ['200', 'extra-light'],
  ['300', 'light'],
  ['400', 'normal'],
  ['400', 'regular'],
  ['500', 'medium'],
  ['600', 'semi-bold'],
  ['700', 'bold'],
] as const;

const meta: Meta = {
  title: 'Components/General/wi-icon',
  component: 'wi-icon',
  argTypes: {
    icon: {
      control: 'text',
      description: 'Four-digit hexadecimal Google Material Symbols code point',
      table: { category: 'Props' },
    },
    label: {
      control: 'text',
      description: 'Accessible label and title text',
      table: { category: 'Props' },
    },
    decorative: {
      control: 'boolean',
      description: 'Hide icon from assistive technology',
      table: { category: 'Props' },
    },
    size: {
      control: 'text',
      description:
        'Size token or integer pixel size from 8 to 128. Token values are shown in the Sizes story.',
      table: {
        category: 'Props',
        type: { summary: "'inherit' | token | integer 8..128" },
      },
    },
    weight: {
      control: 'text',
      description:
        'CSS common font-weight name or integer font variation weight from 100 to 700.',
      table: {
        category: 'Props',
        type: {
          summary:
            "'thin' | 'extra-light' | 'light' | 'normal' | 'regular' | 'medium' | 'semi-bold' | 'bold' | integer 100..700",
        },
      },
    },
    type: {
      control: 'inline-radio',
      options: WiIconPropEnum.type,
      table: { category: 'Props' },
    },
    '--wi-icon-size': {
      control: 'text',
      description:
        'CSS custom property for overriding the rendered icon size, for example 28px. Explicit numeric size props set this variable on the host.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<length>' },
        defaultValue: { summary: 'from size prop' },
      },
    },
    '--wi-icon-weight': {
      control: 'text',
      description:
        'CSS custom property for overriding Material Symbols font variation weight.',
      table: {
        category: 'CSS Variables',
        type: { summary: '100..700' },
        defaultValue: { summary: '200' },
      },
    },
    '--wi-icon-color': {
      control: 'color',
      description: 'CSS custom property for overriding icon color.',
      table: {
        category: 'CSS Variables',
        type: { summary: '<color>' },
        defaultValue: { summary: 'currentColor' },
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// biome-ignore lint/suspicious/noExplicitAny: Storybook args are runtime-shaped.
const Template = (args: any) => {
  const cssVars = [
    args['--wi-icon-size'] ? `--wi-icon-size: ${args['--wi-icon-size']}` : '',
    args['--wi-icon-weight']
      ? `--wi-icon-weight: ${args['--wi-icon-weight']}`
      : '',
    args['--wi-icon-color']
      ? `--wi-icon-color: ${args['--wi-icon-color']}`
      : '',
  ]
    .filter(Boolean)
    .join('; ');

  return html`
    <div style="display: flex; justify-content: center;">
      <wi-icon
        style=${ifDefined(cssVars || undefined)}
        type=${ifDefined(args.type)}
        icon=${ifDefined(args.icon)}
        label=${ifDefined(args.label)}
        decorative=${String(args.decorative ?? true)}
        size=${ifDefined(args.size)}
        weight=${ifDefined(args.weight)}
      ></wi-icon>
    </div>
  `;
};

export const Default: Story = {
  args: {
    type: 'font',
    icon: 'e88a',
    label: 'Home',
    decorative: false,
    size: 'middle',
    weight: '200',
  },
  render: Template,
};

export const FontIcons: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; justify-content: center;">
      ${iconSamples.map(
        (icon) => html`
          <span style="display: inline-flex; align-items: center; gap: 6px;">
            <wi-icon icon=${icon}></wi-icon>
            <code>${icon}</code>
          </span>
        `,
      )}
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: grid; gap: 16px; justify-items: center; text-align: center;">
      <div style="display: grid; gap: 4px; max-width: 640px;">
        <strong>size accepts token values or integer pixel values.</strong>
        <span>
          Token values map to the design scale below. Numeric values are accepted
          as integer pixels from <code>8</code> to <code>128</code>.
        </span>
      </div>
      <div style="display: flex; gap: 16px; align-items: end; flex-wrap: wrap; justify-content: center;">
        ${sizeRows.map(
          ([size, pixels]) => html`
            <span style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px;">
              <wi-icon icon="e88a" size=${size}></wi-icon>
              <code>${size}</code>
              <small>${pixels}</small>
            </span>
          `,
        )}
        <span style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px;">
          <wi-icon icon="e88a" size="72"></wi-icon>
          <code>72</code>
          <small>72px</small>
        </span>
      </div>
    </div>
  `,
};

export const Weights: Story = {
  render: () => html`
    <div style="display: grid; gap: 16px; justify-items: center; text-align: center;">
      <div style="display: grid; gap: 4px; max-width: 720px;">
        <strong>weight accepts CSS common font-weight names or integer values.</strong>
        <span>
          Text values map to common CSS font-weight names. Numeric values are
          accepted as integers from <code>100</code> to <code>700</code>.
        </span>
      </div>
      <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; justify-content: center;">
        ${weightRows.map(
          ([weight, resolved]) => html`
            <span style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px;">
              <wi-icon icon="e88a" size="large" weight=${weight}></wi-icon>
              <code>${weight}</code>
              <small>${resolved}</small>
            </span>
          `,
        )}
      </div>
    </div>
  `,
};

export const Decorative: Story = {
  render: () => html`
    <div style="display: flex; justify-content: center;">
      <span style="display: inline-flex; align-items: center; gap: 8px;">
        <wi-icon icon="e5ca"></wi-icon>
        <span>Decorative check icon next to visible text</span>
      </span>
    </div>
  `,
};

export const SemanticLabel: Story = {
  render: () => html`
    <div style="display: flex; justify-content: center;">
      <wi-icon icon="e88a" decorative="false" label="Home"></wi-icon>
    </div>
  `,
};

export const InvalidInputFallbacks: Story = {
  render: () => {
    const invalidIcon = normalizeWiIconProps(
      { icon: 'home', decorative: false },
      { warn: false },
    );

    return html`
      <div style="display: grid; gap: 12px; justify-items: center; text-align: center;">
        <span>
          Invalid icon <code>home</code> normalizes to
          <code>${invalidIcon.icon}</code>.
        </span>
        <wi-icon icon="home" decorative="false"></wi-icon>
      </div>
    `;
  },
};

export const ButtonComposition: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: center;">
      <wi-button icon="e88a" type="minor">Home</wi-button>
      <wi-button icon="e5ca" type="major" usage="safe">Save</wi-button>
      <wi-button icon="e14c" icon-only label="Delete" type="minor"></wi-button>
    </div>
  `,
};

export const DestructiveTesting: Story = {
  name: 'Destructive Testing',
  render: () =>
    renderDestructiveTestCases(
      [
        {
          name: 'Empty Icon',
          description: 'Empty icon should fall back to the default glyph',
          render: () => html`<wi-icon icon=""></wi-icon>`,
        },
        {
          name: 'Undefined Icon',
          description: 'Undefined icon should fall back gracefully',
          // biome-ignore lint/suspicious/noExplicitAny: destructive test
          render: () => html`<wi-icon .icon=${undefined as any}></wi-icon>`,
        },
        {
          name: 'Invalid Icon Name',
          description: 'Text icon names should normalize to the default glyph',
          render: () => html`<wi-icon icon="home"></wi-icon>`,
        },
        {
          name: 'Malformed Code Point',
          description:
            'Malformed hexadecimal values should not crash rendering',
          render: () => html`<wi-icon icon="zzzz"></wi-icon>`,
        },
        {
          name: 'Overlong Code Point',
          description:
            'Code points longer than four characters should be rejected',
          render: () => html`<wi-icon icon="1f600"></wi-icon>`,
        },
        {
          name: 'HTML Injection Label',
          description: 'Label containing HTML tags should be escaped',
          render: () =>
            html`<wi-icon icon="e88a" decorative="false" label="<script>alert('xss')</script>"></wi-icon>`,
        },
        {
          name: 'Semantic Without Label',
          description:
            'decorative=false without label should fall back to decorative mode',
          render: () =>
            html`<wi-icon icon="e88a" decorative="false"></wi-icon>`,
        },
        {
          name: 'Empty Semantic Label',
          description:
            'Empty semantic label should not create an unnamed image',
          render: () =>
            html`<wi-icon icon="e88a" decorative="false" label=""></wi-icon>`,
        },
        {
          name: 'Invalid Type',
          description: 'Invalid type should fall back to font rendering',
          render: () => html`<wi-icon type="svg" icon="e88a"></wi-icon>`,
        },
        {
          name: 'Invalid Size Token',
          description: 'Invalid size should fall back to the default token',
          render: () => html`<wi-icon icon="e88a" size="huge"></wi-icon>`,
        },
        {
          name: 'Size Below Minimum',
          description: 'Numeric size below 8 should be rejected',
          render: () => html`<wi-icon icon="e88a" size="7"></wi-icon>`,
        },
        {
          name: 'Size Above Maximum',
          description: 'Numeric size above 128 should be rejected',
          render: () => html`<wi-icon icon="e88a" size="129"></wi-icon>`,
        },
        {
          name: 'Non-Integer Size',
          description: 'Fractional sizes should fall back to the default token',
          render: () => html`<wi-icon icon="e88a" size="24.5"></wi-icon>`,
        },
        {
          name: 'Invalid Weight Token',
          description: 'Invalid weight should fall back to default weight',
          render: () => html`<wi-icon icon="e88a" weight="heavy"></wi-icon>`,
        },
        {
          name: 'Weight Below Minimum',
          description: 'Numeric weight below 100 should be rejected',
          render: () => html`<wi-icon icon="e88a" weight="99"></wi-icon>`,
        },
        {
          name: 'Weight Above Maximum',
          description: 'Numeric weight above 700 should be rejected',
          render: () => html`<wi-icon icon="e88a" weight="701"></wi-icon>`,
        },
        {
          name: 'Non-Integer Weight',
          description: 'Fractional weights should fall back to default weight',
          render: () => html`<wi-icon icon="e88a" weight="350.5"></wi-icon>`,
        },
        {
          name: 'Extreme CSS Variable Size',
          description: 'CSS variable overrides should not crash the component',
          render: () =>
            html`<wi-icon icon="e88a" style="--wi-icon-size: 9999px;"></wi-icon>`,
        },
        {
          name: 'Invalid CSS Variable Weight',
          description: 'Invalid CSS variable weight should not break rendering',
          render: () =>
            html`<wi-icon icon="e88a" style="--wi-icon-weight: banana;"></wi-icon>`,
        },
      ],
      'Tests invalid props, malformed code points, accessibility edge cases, and boundary inputs to verify robust fallback behavior.',
    ),
};
