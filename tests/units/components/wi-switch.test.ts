import { afterEach, describe, expect, test, vi } from 'vitest';

import { type WiSwitch, wiSwitchSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

import '#src/styles/index.scss';
import '#components/wi-switch/wi-switch.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-switch', () => {
  test('renders defaults: native checkbox with role="switch", reflected tokens', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input');
    expect(input?.type).toBe('checkbox');
    expect(input?.getAttribute('role')).toBe('switch');
    expect(input?.getAttribute('aria-checked')).toBe('false');
    expect(input?.disabled).toBe(false);
    expect(input?.getAttribute('aria-readonly')).toBeNull();
    expect(el.shadowRoot?.querySelector('.wi-switch__track')).toBeTruthy();
    expect(el.shadowRoot?.querySelectorAll('.wi-switch__option')).toHaveLength(
      0,
    );

    // Enum/boolean defaults reflect to host attributes for :host([...]) CSS.
    expect(el.getAttribute('size')).toBe('middle');
    expect(el.getAttribute('usage')).toBe('normal');
    expect(el.getAttribute('label-position')).toBe('start');
    expect(el.hasAttribute('disabled')).toBe(false);
    expect(el.hasAttribute('readonly')).toBe(false);
  });

  test('emits wi-value-change with a typed boolean detail and updates value', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.label = 'Notifications';
    el.name = 'notifications';

    const change = vi.fn();
    el.addEventListener('wi-value-change', change);
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.click();

    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'notifications', value: true },
      }),
    );
    expect(change.mock.calls[0][0].bubbles).toBe(true);
    expect(change.mock.calls[0][0].composed).toBe(true);
    expect(el.value).toBe(true);

    await el.updateComplete;
    expect(
      el.shadowRoot?.querySelector('input')?.getAttribute('aria-checked'),
    ).toBe('true');
  });

  test('two-option mode emits the typed option value, not the DOM string', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.name = 'billing';
    el.options = [
      { label: 'Monthly', value: 1 },
      { label: 'Yearly', value: 2 },
    ];
    el.value = 1;

    const change = vi.fn();
    el.addEventListener('wi-value-change', change);
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-checked')).toBe('false'); // 1 is the off option
    expect(el.shadowRoot?.querySelectorAll('.wi-switch__option')).toHaveLength(
      2,
    );
    expect(
      el.shadowRoot?.querySelector('.wi-switch__option--on')?.textContent,
    ).toContain('Yearly');

    input.click();

    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'billing', value: 2 }, // number, never "2"
      }),
    );
    expect(el.value).toBe(2);

    await el.updateComplete;
    expect(
      el.shadowRoot?.querySelector('input')?.getAttribute('aria-checked'),
    ).toBe('true');

    input.click();
    expect(change).toHaveBeenLastCalledWith(
      expect.objectContaining({
        detail: { name: 'billing', value: 1 },
      }),
    );
  });

  test('Enter toggles the switch (role="switch" keyboard contract)', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    const change = vi.fn();
    el.addEventListener('wi-value-change', change);
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );

    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: undefined, value: true },
      }),
    );
    expect(el.value).toBe(true);
    expect(input.checked).toBe(true);
  });

  test('readOnly blocks changes but keeps the native input enabled', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.readOnly = true;
    el.value = true;

    const change = vi.fn();
    el.addEventListener('wi-value-change', change);
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(input.disabled).toBe(false);
    expect(input.getAttribute('aria-readonly')).toBe('true');

    input.click();

    expect(change).not.toHaveBeenCalled();
    expect(el.value).toBe(true);
    expect(input.checked).toBe(true);
  });

  test('disabled disables the native input and blocks events', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.disabled = true;

    const change = vi.fn();
    el.addEventListener('wi-value-change', change);
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(input.disabled).toBe(true);

    input.click();

    expect(change).not.toHaveBeenCalled();
    expect(el.value).toBeUndefined();
  });

  test('attribute usage works, including value="false" and the size token mapping', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.setAttribute('label', 'Attribute switch');
    el.setAttribute('size', 'large');
    el.setAttribute('value', 'false');
    el.setAttribute('readonly', '');
    el.setAttribute('prompt-level', 'caution');
    el.setAttribute('prompt', 'Managed by admin');
    document.body.append(el);
    await el.updateComplete;

    expect(el.size).toBe('large');
    expect(el.readOnly).toBe(true);
    expect(el.promptLevel).toBe('caution');

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-checked')).toBe('false'); // "false" means off
    expect(input.getAttribute('aria-readonly')).toBe('true');
    expect(
      el.shadowRoot?.querySelector('.wi-switch__prompt')?.textContent,
    ).toContain('Managed by admin');

    // Shared size custom property mapping (as in the wi-button test).
    const track = el.shadowRoot?.querySelector(
      '.wi-switch__track',
    ) as HTMLElement;
    expect(getComputedStyle(el).getPropertyValue('--size').trim()).toBe('40px');
    expect(getComputedStyle(track).height).toBe('40px');
  });

  test('renders prompt only when present and label from slot overrides label prop', async () => {
    const el = document.createElement('wi-switch') as WiSwitch;
    el.append('Slot label');
    document.body.append(el);
    await el.updateComplete;
    // slotchange fires after the first render
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.wi-switch__prompt')).toBeNull();
    const label = el.shadowRoot?.querySelector(
      '.wi-switch__label',
    ) as HTMLElement;
    expect(label.classList.contains('wi-switch__label--empty')).toBe(false);

    el.prompt = 'Saved automatically';
    await el.updateComplete;
    expect(
      el.shadowRoot?.querySelector('.wi-switch__prompt')?.textContent,
    ).toContain('Saved automatically');
  });
});

describe('wiSwitchSpec.resolve', () => {
  test('invalid values fall back to defaults with structured issues', () => {
    const { props, issues } = wiSwitchSpec.resolve({
      size: 'huge',
      usage: 'urgent',
      labelPosition: 'middle',
      promptLevel: 'emergency',
      options: [{ label: 'only one' }],
    });

    expect(props.size).toBe('middle');
    expect(props.usage).toBe('normal');
    expect(props.labelPosition).toBe('start');
    expect(props.promptLevel).toBeUndefined();
    expect(props.options).toBeUndefined(); // rejected tuple -> boolean mode

    expect(issues).toContainEqual(
      expect.objectContaining({
        component: 'wi-switch',
        prop: 'size',
        received: 'huge',
        expected: '"small" | "middle" | "large" | "extra"',
      }),
    );
    expect(issues.some((issue) => issue.prop === 'usage')).toBe(true);
    expect(issues.some((issue) => issue.prop === 'labelPosition')).toBe(true);
    expect(issues.some((issue) => issue.prop === 'options')).toBe(true);
  });

  test('a value matching neither option reports an issue but keeps rendering', () => {
    const { props, issues } = wiSwitchSpec.resolve({
      options: [
        { label: 'Monthly', value: 'monthly' },
        { label: 'Yearly', value: 'yearly' },
      ],
      value: 'weekly',
    });

    expect(props.value).toBe('weekly');
    expect(issues).toContainEqual(
      expect.objectContaining({
        component: 'wi-switch',
        prop: 'value',
        received: 'weekly',
      }),
    );
  });

  test('option values fall back to labels, then to false/true', () => {
    const { props } = wiSwitchSpec.resolve({
      options: [{ label: 'Off' }, {}],
    });
    expect(props.options).toEqual([{ label: 'Off' }, {}]);
  });
});

describe('wi-switch introspection', () => {
  test('jsonSchema and Storybook argTypes derive from the spec', () => {
    const schema = wiSwitchSpec.jsonSchema();
    expect(schema.title).toBe('wi-switch');
    expect(schema.additionalProperties).toBe(false);
    expect(schema.properties.options?.type).toBe('array');
    expect(schema.properties.size).toMatchObject({
      enum: ['small', 'middle', 'large', 'extra'],
    });

    const argTypes = argTypesFromSpec(wiSwitchSpec);
    expect(argTypes.size).toMatchObject({
      control: { type: 'inline-radio' },
      options: wiSwitchSpec.enums.size,
      table: { category: 'Props', defaultValue: { summary: '"middle"' } },
    });
    expect(argTypes.options?.control).toEqual({ type: 'object' });
    expect(argTypes.readOnly?.control).toEqual({ type: 'boolean' });
    expect(argTypes['--wi-switch-color']?.control).toEqual({ type: 'color' });
    expect(argTypes['event:wi-value-change']?.table?.category).toBe('Events');
    expect(argTypes['part:track']?.table?.category).toBe('CSS Shadow Parts');
    expect(argTypes['slot:default']?.table?.category).toBe('Slots');
  });
});
