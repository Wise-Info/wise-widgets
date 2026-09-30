import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import { wiInputSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

import '#components/wi-input/wi-input';

const meta: Meta = {
  title: 'Components/Data Input/wi-input',
  component: 'wi-input',
  tags: ['autodocs'],
  argTypes: argTypesFromSpec(wiInputSpec),
};

export default meta;
type Story = StoryObj;

// Helper to spread args, since lit needs explicit bindings for boolean/object properties
// biome-ignore lint/suspicious/noExplicitAny: <>
const Template = (args: any) => html`
  <wi-input
    label=${ifDefined(args.label)}
    ?label-inside=${args.labelInside}
    placeholder=${ifDefined(args.placeholder)}
    type=${ifDefined(args.type)}
    .value=${args.value ?? ''}
    name=${ifDefined(args.name)}
    ?required=${args.required}
    ?readonly=${args.readOnly}
    ?disabled=${args.disabled}
    shape=${ifDefined(args.shape)}
    size=${ifDefined(args.size)}
    ?block=${args.block}
    usage=${ifDefined(args.usage)}
    ?error=${args.error}
    prompt=${ifDefined(args.prompt)}
    prompt-level=${ifDefined(args.promptLevel)}
    .prefix=${args.prefix}
    .suffix=${args.suffix}
    ?clearable=${args.clearable}
    maxlength=${ifDefined(args.maxLength)}
    minlength=${ifDefined(args.minLength)}
    autocomplete=${ifDefined(args.autoComplete)}
  ></wi-input>
`;

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
  },
  render: Template,
};

export const LabelInside: Story = {
  render: () => html`
    <div class="storybook-demo-row">
      <wi-input label="Name" label-inside></wi-input>
      <wi-input label="Email" type="email" label-inside shape="line"></wi-input>
    </div>
  `,
};

export const Types: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="Text" type="text" placeholder="Text"></wi-input>
      <wi-input label="Password" type="password" placeholder="Password"></wi-input>
      <wi-input label="Search" type="search" placeholder="Search"></wi-input>
      <wi-input label="Email" type="email" placeholder="Email"></wi-input>
      <wi-input label="Tel" type="tel" placeholder="Tel"></wi-input>
      <wi-input label="Url" type="url" placeholder="Url"></wi-input>
      <wi-input label="Number" type="number" placeholder="Number"></wi-input>
    </div>
  `,
};

export const Shapes: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="Rectangle" shape="rectangle" placeholder="Rectangle"></wi-input>
      <wi-input label="Rounded" shape="rounded" placeholder="Rounded"></wi-input>
      <wi-input label="Line" shape="line" placeholder="Line"></wi-input>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--center">
      <wi-input label="Small" size="small" placeholder="Small"></wi-input>
      <wi-input label="Middle" size="middle" placeholder="Middle"></wi-input>
      <wi-input label="Large" size="large" placeholder="Large"></wi-input>
      <wi-input label="Extra" size="extra" placeholder="Extra"></wi-input>
    </div>
  `,
};

export const Usage: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="Normal" usage="normal" placeholder="Normal"></wi-input>
      <wi-input label="Safe" usage="safe" placeholder="Safe"></wi-input>
      <wi-input label="Notice" usage="notice" placeholder="Notice"></wi-input>
      <wi-input label="Caution" usage="caution" placeholder="Caution"></wi-input>
      <wi-input label="Danger" usage="danger" placeholder="Danger"></wi-input>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="Default" placeholder="Default"></wi-input>
      <wi-input label="Required" required placeholder="Required"></wi-input>
      <wi-input label="Read-only" readonly .value=${'Read-only value'}></wi-input>
      <wi-input label="Disabled" disabled .value=${'Disabled value'}></wi-input>
      <wi-input
        label="Error"
        error
        prompt="This field is required."
        .value=${''}></wi-input>
    </div>
  `,
};

export const PromptLevels: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="Safe" prompt="Looks good." prompt-level="safe"></wi-input>
      <wi-input label="Notice" prompt="Heads up." prompt-level="notice"></wi-input>
      <wi-input label="Caution" prompt="Double check this." prompt-level="caution"></wi-input>
      <wi-input label="Danger" error prompt="This field is invalid." prompt-level="danger"></wi-input>
    </div>
  `,
};

export const Adornments: Story = {
  render: () => html`
    <div class="storybook-demo-row storybook-demo-row--spaced">
      <wi-input label="String prefix" prefix="$" placeholder="0.00"></wi-input>
      <wi-input label="String suffix" suffix="kg" placeholder="0"></wi-input>
      <wi-input
        label="Icon prefix"
        .prefix=${{ icon: 'e88a' }}
        placeholder="Search"></wi-input>
      <wi-input
        label="Icon + text suffix"
        .suffix=${{ icon: 'e88a', content: 'USD' }}
        placeholder="0.00"></wi-input>
    </div>
  `,
};

export const Clearable: Story = {
  render: () => html`
    <wi-input label="Clearable" clearable .value=${'Clear me'}></wi-input>
  `,
};

export const PasswordVisibility: Story = {
  render: () => html`
    <wi-input
      label="Password"
      type="password"
      .value=${'hunter2'}
      placeholder="Password"></wi-input>
  `,
};

export const Block: Story = {
  render: () => html`
    <div class="storybook-demo-block">
      <wi-input label="Block" block placeholder="Full width"></wi-input>
    </div>
  `,
};

export const FormSample: Story = {
  name: 'Form sample',
  render: () => html`
    <form
      style="display: flex; flex-direction: column; gap: 16px; max-width: 320px;"
      @submit=${(e: Event) => e.preventDefault()}>
      <wi-input
        label="Full name"
        name="fullName"
        required
        placeholder="Ada Lovelace"
        autocomplete="name"></wi-input>
      <wi-input
        label="Email"
        name="email"
        type="email"
        required
        placeholder="ada@example.com"
        autocomplete="email"
        prefix=${'@'}></wi-input>
      <wi-input
        label="Password"
        name="password"
        type="password"
        required
        placeholder="At least 8 characters"
        minlength="8"
        autocomplete="new-password"></wi-input>
      <wi-input
        label="Phone"
        name="phone"
        type="tel"
        clearable
        placeholder="+1 555 000 0000"
        autocomplete="tel"></wi-input>
      <wi-input
        label="Website"
        name="website"
        type="url"
        label-inside
        placeholder="https://example.com"
        prompt="Optional."
        autocomplete="url"></wi-input>
    </form>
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
          description: 'Input with no label should render without crashing',
          render: () => html`<wi-input></wi-input>`,
        },
        {
          name: 'Undefined Value',
          description: 'Undefined value should fall back to empty string',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-input label="Undefined" .value=${undefined as any}></wi-input>`,
        },
        {
          name: 'Very Long Value',
          description: 'Extremely long text should not crash or break layout',
          render: () =>
            html`<wi-input label="Long" .value=${'A'.repeat(500)}></wi-input>`,
        },
        {
          name: 'Special Characters',
          description: 'Unicode, emojis and symbols should render safely',
          render: () =>
            html`<wi-input
              label="Special"
              .value=${'特殊字符 & émojis 🚀 !@#$%'}></wi-input>`,
        },
        {
          name: 'HTML Injection Attempt',
          description: 'Value containing HTML tags should be escaped',
          render: () =>
            html`<wi-input
              label="XSS"
              .value=${"<script>alert('xss')</script>"}></wi-input>`,
        },
        {
          name: 'Invalid Type',
          description: 'Invalid type should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-input label="Invalid type" type=${'range' as any}></wi-input>`,
        },
        {
          name: 'Invalid Shape',
          description: 'Invalid shape should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-input label="Invalid shape" shape=${'pill' as any}></wi-input>`,
        },
        {
          name: 'Invalid Size',
          description: 'Invalid size should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-input label="Invalid size" size=${'huge' as any}></wi-input>`,
        },
        {
          name: 'Invalid Usage',
          description: 'Invalid usage should fall back to default',
          render: () =>
            // biome-ignore lint/suspicious/noExplicitAny: destructive test
            html`<wi-input label="Invalid usage" usage=${'bad' as any}></wi-input>`,
        },
        {
          name: 'minLength greater than maxLength',
          description: 'minLength > maxLength should be dropped, not crash',
          render: () =>
            html`<wi-input
              label="Length bounds"
              minlength="10"
              maxlength="5"></wi-input>`,
        },
        {
          name: 'Disabled + Readonly + Required',
          description: 'Conflicting boolean states should not crash',
          render: () =>
            html`<wi-input
              label="Conflicting"
              disabled
              readonly
              required></wi-input>`,
        },
        {
          name: 'Clearable Without Value',
          description:
            'Clear button must not render when there is nothing to clear',
          render: () =>
            html`<wi-input label="Empty clearable" clearable></wi-input>`,
        },
        {
          name: 'Prefix Object Without Icon Or Content',
          description: 'An empty adornment object should render nothing',
          render: () =>
            html`<wi-input label="Empty prefix" .prefix=${{}}></wi-input>`,
        },
        {
          name: 'Password With Prefix And Suffix',
          description: 'Adornments, clear and visibility toggle together',
          render: () =>
            html`<wi-input
              label="Everything"
              type="password"
              clearable
              prefix="lock"
              suffix=${{ icon: 'e88a' }}
              .value=${'hunter2'}></wi-input>`,
        },
      ],
      'Tests edge cases, invalid props, and boundary inputs to verify robust error handling and graceful degradation.',
    ),
};
