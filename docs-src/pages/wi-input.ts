import type { DocPage } from './types.js';

type Input = HTMLElementTagNameMap['wi-input'];

/**
 * Data Input → wi-input.
 *
 * Derived from src/components/wi-input/README.md and spec.ts.
 * Events: wi-value-change (live typing), wi-change (commit/blur).
 * Property-only: prefix/suffix objects.
 */
export const wiInputPage: DocPage = {
  id: 'wi-input',
  title: 'wi-input',
  category: 'Data Input',
  status: 'stable',
  summary:
    'A native <input> with Wise Widgets styling: label, prefix/suffix, ' +
    'clear button and password visibility toggle. Use for a single line of ' +
    'text, number, email, etc. Use wi-textarea for multi-line text.',
  examples: [
    {
      title: 'Basic usage',
      description:
        'Type into the field: <code>wi-value-change</code> fires on every ' +
        'keystroke, <code>wi-change</code> fires on commit (blur/Enter).',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Name" placeholder="Enter your name"></wi-input>
        </div>
      `,
      json: { component: 'wi-input', label: 'Name', placeholder: 'Enter your name' },
    },
    {
      title: 'Types',
      description:
        '<code>text</code>, <code>password</code>, <code>search</code>, ' +
        '<code>email</code>, <code>tel</code>, <code>url</code>, <code>number</code>. ' +
        '<code>password</code> gets a visibility toggle.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Text" type="text" placeholder="Text"></wi-input>
          <wi-input label="Password" type="password" value="hunter2" placeholder="Password"></wi-input>
          <wi-input label="Search" type="search" placeholder="Search"></wi-input>
          <wi-input label="Email" type="email" placeholder="ada@example.com"></wi-input>
          <wi-input label="Tel" type="tel" placeholder="+1 555 000 0000"></wi-input>
          <wi-input label="URL" type="url" placeholder="https://example.com"></wi-input>
          <wi-input label="Number" type="number" placeholder="100"></wi-input>
        </div>
      `,
      json: { component: 'wi-input', label: 'Email', type: 'email', placeholder: 'ada@example.com' },
    },
    {
      title: 'Shapes',
      description:
        '<code>rectangle</code>, <code>rounded</code> (default), <code>line</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Rectangle" shape="rectangle" placeholder="Rectangle"></wi-input>
          <wi-input label="Rounded" shape="rounded" placeholder="Rounded (default)"></wi-input>
          <wi-input label="Line" shape="line" placeholder="Line"></wi-input>
        </div>
      `,
      json: { component: 'wi-input', label: 'Rounded', shape: 'rounded' },
    },
    {
      title: 'Sizes',
      description:
        '<code>small</code>, <code>middle</code> (default), <code>large</code>, ' +
        '<code>extra</code>.',
      html: `
        <div class="docs-row">
          <wi-input label="Small" size="small" placeholder="Small"></wi-input>
          <wi-input label="Middle" size="middle" placeholder="Middle"></wi-input>
          <wi-input label="Large" size="large" placeholder="Large"></wi-input>
          <wi-input label="Extra" size="extra" placeholder="Extra"></wi-input>
        </div>
      `,
      json: { component: 'wi-input', label: 'Middle', size: 'middle' },
    },
    {
      title: 'States: required, readonly, disabled',
      description:
        '<code>required</code> adds an asterisk. <code>readonly</code> blocks ' +
        'edits but stays focusable. <code>disabled</code> blocks everything.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Default" placeholder="Default"></wi-input>
          <wi-input label="Required" required placeholder="Required"></wi-input>
          <wi-input label="Read-only" readonly value="Read-only value"></wi-input>
          <wi-input label="Disabled" disabled value="Disabled value"></wi-input>
        </div>
      `,
      json: {
        component: 'wi-input',
        label: 'Name',
        required: true,
        disabled: false,
        readOnly: false,
      },
    },
    {
      title: 'Error and prompt',
      description:
        '<code>error</code> flags the field; <code>prompt</code> shows a ' +
        'message underneath. <code>promptLevel</code>: <code>safe</code>, ' +
        '<code>notice</code>, <code>caution</code>, <code>danger</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Email" prompt="We will never share your email."></wi-input>
          <wi-input label="Email" error prompt="A valid email is required." value="not-an-email"></wi-input>
          <wi-input label="Username" prompt="Looks good!" prompt-level="safe" value="ada"></wi-input>
          <wi-input label="Username" prompt="Too short." prompt-level="danger" value="ab" error></wi-input>
        </div>
      `,
      json: {
        component: 'wi-input',
        label: 'Email',
        error: true,
        prompt: 'A valid email is required.',
      },
    },
    {
      title: 'Prefix and suffix',
      description:
        '<code>prefix</code>/<code>suffix</code> accept a string or an object ' +
        '<code>{ icon?, content? }</code> for an icon + text. Object adornments ' +
        'are property-only — set them in <code>setup</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Currency" prefix="$" placeholder="0.00"></wi-input>
          <wi-input label="Weight" suffix="kg" placeholder="0"></wi-input>
          <wi-input id="icon-prefix" label="Search" placeholder="Search"></wi-input>
          <wi-input id="icon-suffix" label="Amount" placeholder="0.00"></wi-input>
        </div>
      `,
      setup(root) {
        const iconPrefix = root.querySelector<Input>('#icon-prefix');
        if (iconPrefix) (iconPrefix as any).prefix = { icon: 'e88a' };

        const iconSuffix = root.querySelector<Input>('#icon-suffix');
        if (iconSuffix) (iconSuffix as any).suffix = { icon: 'e88a', content: 'USD' };
      },
      json: {
        component: 'wi-input',
        label: 'Amount',
        prefix: { icon: 'e88a' },
        suffix: { icon: 'e88a', content: 'USD' },
      },
    },
    {
      title: 'Clearable and password toggle',
      description:
        '<code>clearable</code> shows a clear button when the value is ' +
        'non-empty. <code>type="password"</code> adds a visibility toggle.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Clearable" clearable value="Clear me"></wi-input>
          <wi-input label="Password" type="password" value="hunter2"></wi-input>
        </div>
      `,
      json: {
        component: 'wi-input',
        label: 'Password',
        type: 'password',
        value: 'hunter2',
      },
    },
    {
      title: 'Label inside (floating)',
      description:
        '<code>label-inside</code> floats the label inside the field. Combine ' +
        'with <code>block</code> for full-width fields.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-input label="Name" label-inside placeholder="Name"></wi-input>
          <wi-input label="Email" type="email" label-inside shape="line" placeholder="Email"></wi-input>
          <wi-input label="Block + labelInside" label-inside block placeholder="Full width"></wi-input>
        </div>
      `,
      json: {
        component: 'wi-input',
        label: 'Email',
        type: 'email',
        labelInside: true,
      },
    },
    {
      title: 'Form sample (composition)',
      description:
        'A realistic sign-up form combining several features: types, ' +
        'required, clearable, label-inside, prompt, prefix, autocomplete.',
      html: `
        <form
          class="docs-col docs-col--stretch"
          style="max-width: 360px;"
          onsubmit="event.preventDefault()">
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
            prefix="@"></wi-input>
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
      json: {
        component: 'wi-input',
        label: 'Email',
        name: 'email',
        type: 'email',
        required: true,
        placeholder: 'ada@example.com',
        autoComplete: 'email',
      },
    },
  ],
};

export default wiInputPage;