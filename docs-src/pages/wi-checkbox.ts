import type { DocPage } from './types.js';

type Checkbox = HTMLElementTagNameMap['wi-checkbox'];

/**
 * Data Input → wi-checkbox.
 *
 * Derived from src/components/wi-checkbox/README.md and spec.ts.
 * Event: wi-value-change { name?, value?, checked }.
 * Property-only: indeterminate (no HTML attribute), icon object.
 */
export const wiCheckboxPage: DocPage = {
  id: 'wi-checkbox',
  title: 'wi-checkbox',
  category: 'Data Input',
  status: 'stable',
  summary:
    'A single native checkbox with Wise Widgets styling. Use for a standalone ' +
    'boolean choice, or as one option inside wi-checkbox-group. Do not use ' +
    'for single-choice selection; use wi-radio-group instead.',
  examples: [
    {
      title: 'Basic checked / unchecked',
      description:
        'Toggle the checkbox: <code>wi-value-change</code> fires with ' +
        '<code>{ name?, value?, checked }</code>.',
      html: `
        <div class="docs-col">
          <wi-checkbox label="Unchecked" value="demo"></wi-checkbox>
          <wi-checkbox label="Checked" value="demo" checked></wi-checkbox>
        </div>
      `,
      json: { component: 'wi-checkbox', label: 'Accept terms', value: 'agreed' },
    },
    {
      title: 'States',
      description:
        '<code>checked</code>, <code>indeterminate</code>, <code>readonly</code>, ' +
        '<code>disabled</code>, <code>disabled checked</code>. ' +
        '<code>indeterminate</code> is property-only — set it in <code>setup</code>.',
      html: `
        <div class="docs-col">
          <wi-checkbox label="Unchecked" value="unchecked"></wi-checkbox>
          <wi-checkbox label="Checked" value="checked" checked></wi-checkbox>
          <wi-checkbox id="indeterminate-demo" label="Indeterminate" value="indeterminate"></wi-checkbox>
          <wi-checkbox label="Readonly" value="readonly" readonly checked></wi-checkbox>
          <wi-checkbox label="Disabled" value="disabled" disabled></wi-checkbox>
          <wi-checkbox label="Disabled checked" value="disabled-checked" disabled checked></wi-checkbox>
        </div>
      `,
      setup(root) {
        const el = root.querySelector<Checkbox>('#indeterminate-demo');
        if (el) el.indeterminate = true;
      },
      json: {
        component: 'wi-checkbox',
        label: 'Indeterminate',
        value: 'indeterminate',
        indeterminate: true,
      },
    },
    {
      title: 'Sizes',
      description:
        '<code>small</code>, <code>middle</code> (default), <code>large</code>, ' +
        '<code>extra</code>.',
      html: `
        <div class="docs-row">
          <wi-checkbox label="small" value="small" size="small" checked></wi-checkbox>
          <wi-checkbox label="middle" value="middle" size="middle" checked></wi-checkbox>
          <wi-checkbox label="large" value="large" size="large" checked></wi-checkbox>
          <wi-checkbox label="extra" value="extra" size="extra" checked></wi-checkbox>
        </div>
      `,
      json: { component: 'wi-checkbox', label: 'middle', size: 'middle' },
    },
    {
      title: 'Usage',
      description:
        '<code>normal</code>, <code>safe</code>, <code>notice</code>, ' +
        '<code>caution</code>, <code>danger</code>. Controls the checked color.',
      html: `
        <div class="docs-row">
          <wi-checkbox label="normal" value="normal" usage="normal" checked></wi-checkbox>
          <wi-checkbox label="safe" value="safe" usage="safe" checked></wi-checkbox>
          <wi-checkbox label="notice" value="notice" usage="notice" checked></wi-checkbox>
          <wi-checkbox label="caution" value="caution" usage="caution" checked></wi-checkbox>
          <wi-checkbox label="danger" value="danger" usage="danger" checked></wi-checkbox>
        </div>
      `,
      json: { component: 'wi-checkbox', label: 'danger', usage: 'danger' },
    },
    {
      title: 'Icons',
      description:
        '<code>icon</code> (code point or object), <code>iconPosition</code> ' +
        '(<code>start</code>/<code>end</code>), <code>iconOnly</code>. ' +
        'Object icons are property-only.',
      html: `
        <div class="docs-col">
          <wi-checkbox label="Icon start (default)" value="icon-start" icon="e88a" checked></wi-checkbox>
          <wi-checkbox label="Icon end" value="icon-end" icon="e88a" icon-position="end" checked></wi-checkbox>
          <wi-checkbox label="Accessible name" value="icon-only" icon="e88a" icon-only checked></wi-checkbox>
          <wi-checkbox id="icon-object-demo" label="Object icon props" value="icon-obj" checked></wi-checkbox>
        </div>
      `,
      setup(root) {
        const el = root.querySelector<Checkbox>('#icon-object-demo');
        if (el) el.icon = { icon: 'e88a', size: 'large', weight: '300' };
      },
      json: {
        component: 'wi-checkbox',
        label: 'Accept terms',
        icon: 'e88a',
        iconPosition: 'start',
      },
    },
    {
      title: 'Agee to terms (realistic)',
      description:
        'A required confirmation checkbox — the canonical use case for a ' +
        'standalone wi-checkbox outside of a group.',
      html: `
        <wi-checkbox
          name="terms"
          label="I agree to the terms and conditions"
          value="agreed"
          required></wi-checkbox>
      `,
      json: {
        component: 'wi-checkbox',
        name: 'terms',
        label: 'I agree to the terms and conditions',
        value: 'agreed',
        required: true,
      },
    },
  ],
};

export default wiCheckboxPage;