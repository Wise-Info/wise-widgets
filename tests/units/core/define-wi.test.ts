import { html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { defineWi, prop, WiElement, z } from '#core';

const spec = defineWi('wi-test', {
  description: 'Test component.',
  props: {
    label: prop(z.string(), { default: '', description: 'Label text.' }),
    tone: prop(z.enum(['plain', 'loud']), { default: 'plain' }),
    count: prop(z.number().check(z.int(), z.minimum(0)), { default: 1 }),
    size: prop(
      z.union([
        z.enum(['small', 'large']),
        z.number().check(z.int(), z.minimum(8)),
      ]),
      { default: 'small' },
    ),
    open: prop(z.boolean(), { default: false }),
    visible: prop(z.boolean(), { default: true }),
    href: prop(z.string().check(z.trim(), z.minLength(1))),
    iconName: prop(z.string(), { required: true, attribute: 'icon' }),
    options: prop(z.array(z.object({ id: z.string() }))),
    meta: prop(z.strictObject({ a: z.optional(z.enum(['x', 'y'])) })),
  },
  events: { 'wi-test-fire': z.object({ label: z.string() }) },
  derive(props, report) {
    if (props.open && !props.label) {
      report({
        prop: 'label',
        received: props.label,
        expected: 'non-empty string',
        hint: 'Needed when open.',
      });
    }
    return props;
  },
});

describe('spec.resolve / normalize', () => {
  test('valid input passes through and absent props get defaults', () => {
    const { props, issues } = spec.resolve({
      label: 'Hi',
      tone: 'loud',
      iconName: 'x',
    });
    expect(issues).toEqual([]);
    expect(props).toMatchObject({
      label: 'Hi',
      tone: 'loud',
      count: 1,
      size: 'small',
      open: false,
      visible: true,
    });
    expect(props.href).toBeUndefined();
  });

  test('invalid values fall back per prop with structured issues', () => {
    const { props, issues } = spec.resolve({
      tone: 'Loud',
      count: -1,
      href: 5,
      label: 'ok',
    });
    expect(props.tone).toBe('plain');
    expect(props.count).toBe(1);
    expect(props.href).toBeUndefined();
    expect(props.label).toBe('ok');
    const tone = issues.find((i) => i.prop === 'tone');
    expect(tone).toEqual({
      component: 'wi-test',
      prop: 'tone',
      received: 'Loud',
      expected: '"plain" | "loud"',
      hint: 'Did you mean "loud"? Using default "plain".',
    });
    expect(issues.find((i) => i.prop === 'count')?.expected).toBe(
      'integer >= 0',
    );
    expect(issues.find((i) => i.prop === 'href')?.hint).toMatch(/ignored/);
  });

  test('coerces attribute strings: booleans and numbers', () => {
    const { props, issues } = spec.resolve({
      open: 'true',
      visible: 'false',
      count: '3',
      size: '24',
      label: 'x',
    });
    expect(issues).toEqual([]);
    expect(props).toMatchObject({
      open: true,
      visible: false,
      count: 3,
      size: 24,
    });
    expect(spec.resolve({ open: '' }).props.open).toBe(true);
  });

  test('blank strings and null count as absent without issues', () => {
    const { props, issues } = spec.resolve({
      tone: '',
      href: '   ',
      label: null,
    });
    expect(issues).toEqual([]);
    expect(props).toMatchObject({ tone: 'plain', label: '' });
    expect(props.href).toBeUndefined();
  });

  test('nested object errors report the deep path', () => {
    const { props, issues } = spec.resolve({ meta: { a: 'z' } });
    expect(props.meta).toBeUndefined();
    expect(issues[0]).toMatchObject({ prop: 'meta', path: ['meta', 'a'] });
    expect(spec.resolve({ options: [{ id: 'a' }] }).props.options).toEqual([
      { id: 'a' },
    ]);
  });

  test('unknown keys, non-object input and derive() produce issues', () => {
    expect(spec.resolve({ nope: 1 }).issues[0]).toMatchObject({
      prop: 'nope',
      expected: 'a known prop',
    });
    const bad = spec.resolve('oops');
    expect(bad.issues[0]).toMatchObject({ prop: '', expected: 'object' });
    expect(bad.props.tone).toBe('plain');
    expect(spec.resolve({ open: true }).issues[0]).toMatchObject({
      prop: 'label',
      hint: 'Needed when open.',
    });
  });

  test('normalize warns unless warn:false', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    spec.normalize({ tone: 'bad' });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('[wi-test] Invalid prop "tone"');
    spec.normalize({ tone: 'bad' }, { warn: false });
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});

describe('derived artifacts', () => {
  test('jsonSchema: 2020-12, strict, descriptions, defaults, required', () => {
    const schema = spec.jsonSchema();
    expect(schema.$schema).toBe('https://json-schema.org/draft/2020-12/schema');
    expect(schema.title).toBe('wi-test');
    expect(schema.description).toBe('Test component.');
    expect(schema.additionalProperties).toBe(false);
    expect(schema.required).toEqual(['iconName']);
    expect(schema.properties.label).toEqual({
      type: 'string',
      default: '',
      description: 'Label text.',
    });
    expect(schema.properties.tone).toMatchObject({
      enum: ['plain', 'loud'],
      default: 'plain',
    });
    expect(spec.jsonSchema()).toBe(schema);
  });

  test('enums and defaults are derived', () => {
    expect(spec.enums.tone).toEqual(['plain', 'loud']);
    expect((spec.enums as Record<string, unknown>).size).toEqual([
      'small',
      'large',
    ]);
    expect(spec.defaults).toEqual({
      label: '',
      tone: 'plain',
      count: 1,
      size: 'small',
      open: false,
      visible: true,
    });
  });

  test('Lit property declarations follow attribute/reflect rules', () => {
    const p = spec.properties as Record<
      string,
      { attribute?: unknown; reflect?: boolean; type?: unknown }
    >;
    expect(p.label).toMatchObject({ attribute: 'label', reflect: false });
    expect(p.tone).toMatchObject({ attribute: 'tone', reflect: true });
    expect(p.open).toMatchObject({ attribute: 'open', reflect: true });
    expect(p.count).toMatchObject({ reflect: false, type: Number });
    expect(p.iconName).toMatchObject({ attribute: 'icon' });
    expect(p.options).toMatchObject({ attribute: false, reflect: false });
    expect(p.meta.attribute).toBe(false);
    expect(spec.info('tone')).toMatchObject({
      kind: 'enum',
      type: '"plain" | "loud"',
      default: 'plain',
    });
  });
});

@customElement('wi-core-test')
class WiCoreTest extends WiElement(spec) {
  override render() {
    return html`<span>${this.props.label}:${this.props.tone}</span>`;
  }
  fire() {
    return this.emit('wi-test-fire', { label: this.props.label });
  }
}

describe('WiElement', () => {
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  test('initializes typed fields from defaults and reflects enum/boolean', async () => {
    const el = document.createElement('wi-core-test') as WiCoreTest;
    document.body.append(el);
    await el.updateComplete;
    expect(el.tone).toBe('plain');
    expect(el.getAttribute('tone')).toBe('plain');
    expect(el.hasAttribute('open')).toBe(false);
    expect(el.getAttribute('visible')).toBe('');
    el.open = true;
    await el.updateComplete;
    expect(el.hasAttribute('open')).toBe(true);
  });

  test('attributes are coerced: boolean "false", numeric strings', async () => {
    document.body.innerHTML =
      '<wi-core-test visible="false" open count="4" size="32" label="A"></wi-core-test>';
    const el = document.body.firstElementChild as WiCoreTest;
    await el.updateComplete;
    expect(el.visible).toBe(false);
    expect(el.open).toBe(true);
    expect(el.props).toMatchObject({
      visible: false,
      open: true,
      count: 4,
      size: 32,
      label: 'A',
    });
  });

  test('props are memoized until a field changes', async () => {
    const el = document.createElement('wi-core-test') as WiCoreTest;
    document.body.append(el);
    await el.updateComplete;
    const first = el.props;
    expect(el.props).toBe(first);
    el.label = 'B';
    expect(el.props).not.toBe(first);
    expect(el.props.label).toBe('B');
  });

  test('invalid values render the default and warn once per instance', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('wi-core-test') as WiCoreTest;
    el.label = 'X';
    (el as unknown as { tone: string }).tone = 'shout';
    document.body.append(el);
    await el.updateComplete;
    el.label = 'Y';
    await el.updateComplete;
    expect(el.shadowRoot?.textContent).toContain('Y:plain');
    expect(
      warn.mock.calls.filter((c) => String(c[0]).includes('"tone"')),
    ).toHaveLength(1);
  });

  test('emit dispatches a bubbling, composed event with typed detail', async () => {
    const el = document.createElement('wi-core-test') as WiCoreTest;
    el.label = 'Go';
    document.body.append(el);
    const handler = vi.fn();
    document.body.addEventListener('wi-test-fire', handler);
    el.fire();
    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { label: 'Go' }, composed: true }),
    );
  });
});

describe('spec.embed', () => {
  test('partial strict object without defaults, keeps descriptions', () => {
    const embedded = spec.embed();
    expect(z.parse(embedded, {})).toEqual({});
    expect(z.parse(embedded, { tone: 'loud' })).toEqual({ tone: 'loud' });
    expect(z.safeParse(embedded, { extra: 1 }).success).toBe(false);
    const js = z.toJSONSchema(embedded, { io: 'input' }) as {
      properties: Record<string, { description?: string }>;
    };
    expect(js.properties.label.description).toBe('Label text.');
  });
});

// Type-level check: embed() keeps prop output types.
type Embedded = z.output<ReturnType<typeof spec.embed>>;
const _embeddedTone: Embedded['tone'] = 'loud';
void _embeddedTone;
