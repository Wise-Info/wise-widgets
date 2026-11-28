import type { DocPage } from './types.js';

type Radio = HTMLElementTagNameMap['wi-radio'];

/**
 * `label` and `value` are declared with `@property({ attribute: false })`, so
 * today only the JS property works: the visible label comes from the slot and
 * `setup` assigns the value that shows up in `wi-value-change.detail`.
 */
function assignValues(root: HTMLElement, values: string[]): void {
  root.querySelectorAll<Radio>('wi-radio').forEach((radio, index) => {
    const value = values[index];
    if (value === undefined) return;
    radio.value = value;
    radio.label = value;
  });
}

/**
 * Data Input → wi-radio.
 *
 * Derived from src/components/wi-radio/README.md plus the shadow-DOM behaviour
 * verified in the browser (see the "shared name" example).
 */
export const wiRadioPage: DocPage = {
  id: 'wi-radio',
  title: 'wi-radio',
  category: 'Data Input',
  status: 'stable',
  summary:
    'One native radio input wrapped in a label. Use it for a single option; use ' +
    'wi-radio-group for an option set, because radio inputs that live in ' +
    'different shadow roots do not exclude each other. Note: label and value are ' +
    'property-only (attribute: false) — the slot provides the visible text.',
  examples: [
    {
      title: 'Basic',
      description:
        'The default slot is the visible label. Change the selection and watch ' +
        '<code>wi-value-change</code> in the log: the detail is ' +
        '<code>{ name, value, label }</code>.',
      html: `
        <div class="docs-row">
          <wi-radio name="basic">Basic radio</wi-radio>
          <wi-radio name="basic" checked>Checked by default</wi-radio>
        </div>
      `,
      setup: (root) => assignValues(root, ['basic', 'checked']),
      json: { component: 'wi-radio', name: 'plan', label: 'Pro', value: 'pro' },
    },
    {
      title: 'checked, readOnly and disabled',
      description:
        '<code>checked</code> sets the initial state, <code>readOnly</code> ' +
        '(attribute <code>readonly</code>) keeps the value but blocks changes, ' +
        '<code>disabled</code> greys it out and removes it from the tab order.',
      html: `
        <div class="docs-row">
          <wi-radio name="states">Unchecked</wi-radio>
          <wi-radio name="states" checked>Checked</wi-radio>
          <wi-radio name="states-readonly" checked readonly>Read-only</wi-radio>
          <wi-radio name="states-disabled">Disabled</wi-radio>
          <wi-radio name="states-disabled" checked disabled>Disabled + checked</wi-radio>
        </div>
      `,
      setup: (root) =>
        assignValues(root, [
          'unchecked',
          'checked',
          'readonly',
          'disabled',
          'disabled-checked',
        ]),
    },
    {
      title: 'size',
      description:
        '<code>mini | small | middle | large | extra</code> — resolved through ' +
        'the shared <code>--size</code> token, so the control and its label scale ' +
        'together.',
      html: `
        <div class="docs-row" style="align-items: flex-end;">
          <wi-radio name="size" size="mini" checked>mini</wi-radio>
          <wi-radio name="size" size="small" checked>small</wi-radio>
          <wi-radio name="size" size="middle" checked>middle</wi-radio>
          <wi-radio name="size" size="large" checked>large</wi-radio>
          <wi-radio name="size" size="extra" checked>extra</wi-radio>
        </div>
      `,
    },
    {
      title: 'usage',
      description:
        'Semantic intent colour for the checked control: ' +
        '<code>normal | safe | notice | caution | danger</code>.',
      html: `
        <div class="docs-row">
          <wi-radio name="usage" usage="normal" checked>normal</wi-radio>
          <wi-radio name="usage" usage="safe" checked>safe</wi-radio>
          <wi-radio name="usage" usage="notice" checked>notice</wi-radio>
          <wi-radio name="usage" usage="caution" checked>caution</wi-radio>
          <wi-radio name="usage" usage="danger" checked>danger</wi-radio>
        </div>
      `,
    },
    {
      title: 'icon, icon-position and icon-only',
      description:
        '<code>icon</code> takes a Material Symbols code point (or a ' +
        '<code>WiIconProps</code> object as a property); ' +
        '<code>icon-position="end"</code> moves it after the label and ' +
        '<code>icon-only</code> drops the text.',
      html: `
        <div class="docs-row">
          <wi-radio name="icon" icon="e838" checked>Starred</wi-radio>
          <wi-radio name="icon" icon="e87d">Favourite</wi-radio>
          <wi-radio name="icon-end" icon="e5ca" icon-position="end" checked>Icon at end</wi-radio>
          <wi-radio name="icon-only" icon="e8b8" icon-only checked></wi-radio>
        </div>
      `,
      json: {
        component: 'wi-radio',
        name: 'quality',
        label: 'Starred',
        value: 'starred',
        icon: 'e838',
        iconPosition: 'start',
      },
    },
    {
      title: 'required',
      description:
        '<code>required</code> is forwarded to the native input, so it ' +
        'participates in form validation and constraint reporting.',
      html: `
        <form>
          <div class="docs-row">
            <wi-radio name="required" required>Required option A</wi-radio>
            <wi-radio name="required">Option B</wi-radio>
            <button type="submit">Submit (native validation)</button>
          </div>
        </form>
      `,
      setup: (root) => assignValues(root, ['a', 'b']),
    },
    {
      title: 'A shared name does not make standalone radios exclusive',
      description:
        'Verified in the browser: each <code>wi-radio</code> renders its own ' +
        '<code>&lt;input type="radio"&gt;</code> inside its own shadow root, and ' +
        'radio groups are scoped to a single tree — so both of the radios below ' +
        'stay checked even though they share <code>name="scope"</code>. Use ' +
        '<a href="#/wi-radio-group">wi-radio-group</a> for a single-choice set; ' +
        'it owns the selection through its <code>value</code> prop.',
      html: `
        <div class="docs-row">
          <wi-radio name="scope">Option 1</wi-radio>
          <wi-radio name="scope">Option 2</wi-radio>
          <wi-radio name="scope">Option 3</wi-radio>
        </div>
      `,
      setup: (root) => assignValues(root, ['one', 'two', 'three']),
    },
    {
      title: 'Property API',
      description:
        'Everything is settable from JavaScript, including <code>label</code> ' +
        '(which the attribute does not reach) and a numeric value. The ' +
        '<code>setup</code> hook below is exactly what an agent-rendered host app ' +
        'would do.',
      html: `
        <div class="docs-row">
          <wi-radio id="prop-label" name="props"></wi-radio>
          <wi-radio id="prop-number" name="props"></wi-radio>
          <wi-radio id="prop-icon" name="props"></wi-radio>
        </div>
      `,
      setup(root) {
        const label = root.querySelector<Radio>('#prop-label');
        if (label) {
          label.label = 'Label from a property';
          label.value = 'from-property';
          label.checked = true;
        }
        const numeric = root.querySelector<Radio>('#prop-number');
        if (numeric) {
          numeric.label = 42;
          numeric.value = 42;
        }
        const icon = root.querySelector<Radio>('#prop-icon');
        if (icon) {
          icon.label = 'Object icon props';
          icon.value = 'object-icon';
          icon.icon = { icon: 'e88a', weight: 'bold' };
        }
      },
      json: {
        component: 'wi-radio',
        name: 'props',
        label: 'Label from a property',
        value: 'from-property',
        checked: true,
        icon: { icon: 'e88a', weight: 'bold' },
      },
    },
  ],
};

export default wiRadioPage;
