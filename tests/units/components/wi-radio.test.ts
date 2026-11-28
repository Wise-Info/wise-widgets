import { afterEach, describe, expect, test, vi } from 'vitest';

import {
  normalizeWiRadioGroupProps,
  normalizeWiRadioProps,
  type WiRadio,
  WiRadioDefaults,
  type WiRadioGroup,
  wiRadioGroupSchema,
  wiRadioSchema,
} from '#components';

import '#components/wi-radio/wi-radio.ts';
import '#components/wi-radio-group/wi-radio-group.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-radio', () => {
  test('renders a native radio input and emits value change', async () => {
    const radio = document.createElement('wi-radio') as WiRadio;
    radio.name = 'choice';
    radio.label = 'Alpha';
    radio.value = 'a';
    const change = vi.fn();
    radio.addEventListener('wi-value-change', change);

    document.body.append(radio);
    await radio.updateComplete;

    radio.shadowRoot?.querySelector<HTMLInputElement>('input')?.click();

    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'choice', value: 'a', label: 'Alpha' },
      }),
    );
  });

  test('uses rs-fe-common radio symbol sizing and color states', async () => {
    const radio = document.createElement('wi-radio') as WiRadio;
    radio.label = 'Alpha';

    document.body.append(radio);
    await radio.updateComplete;

    const control =
      radio.shadowRoot?.querySelector<HTMLElement>('.wi-radio__control');
    const symbol =
      radio.shadowRoot?.querySelector<HTMLElement>('.wi-radio__symbol');

    expect(control).not.toBeNull();
    expect(symbol).not.toBeNull();
    expect(getComputedStyle(symbol!).width).toBe('18px');
    expect(
      Number.parseFloat(getComputedStyle(symbol!, '::before').width),
    ).toBeCloseTo(8.1, 1);
    expect(getComputedStyle(control!).color).toBe('rgb(51, 51, 51)');
    expect(getComputedStyle(symbol!).borderColor).toBe('rgb(102, 102, 102)');
    expect(getComputedStyle(symbol!, '::before').backgroundColor).toBe(
      'rgb(102, 102, 102)',
    );

    radio.checked = true;
    await radio.updateComplete;

    expect(getComputedStyle(control!).color).toBe('rgb(51, 92, 255)');
    expect(getComputedStyle(symbol!).borderColor).toBe('rgb(51, 92, 255)');
    expect(getComputedStyle(symbol!, '::before').backgroundColor).toBe(
      'rgb(51, 92, 255)',
    );
    expect(getComputedStyle(symbol!, '::before').opacity).toBe('1');
  });

  test('keeps readonly checked radios visibly selected', async () => {
    const radio = document.createElement('wi-radio') as WiRadio;
    radio.label = 'Alpha';
    radio.checked = true;
    radio.readOnly = true;

    document.body.append(radio);
    await radio.updateComplete;

    const input = radio.shadowRoot?.querySelector<HTMLInputElement>('input');
    const control =
      radio.shadowRoot?.querySelector<HTMLElement>('.wi-radio__control');
    const symbol =
      radio.shadowRoot?.querySelector<HTMLElement>('.wi-radio__symbol');

    expect(input?.disabled).toBe(true);
    expect(getComputedStyle(control!).color).toBe('rgb(102, 102, 102)');
    expect(getComputedStyle(symbol!).borderColor).toBe('rgb(51, 92, 255)');
    expect(getComputedStyle(symbol!, '::before').backgroundColor).toBe(
      'rgb(51, 92, 255)',
    );
  });

  test('keeps reflecting an externally set checked after a user click (P0 #1)', async () => {
    const radio = document.createElement('wi-radio') as WiRadio;
    document.body.append(radio);
    await radio.updateComplete;

    const input = radio.shadowRoot?.querySelector<HTMLInputElement>('input');
    input?.click();
    await radio.updateComplete;
    expect(input?.checked).toBe(true);

    // Setting `checked` from outside, after the user's own click, must still
    // change the rendered radio (a `?checked` attribute binding would not).
    radio.checked = false;
    await radio.updateComplete;
    expect(input?.checked).toBe(false);

    radio.checked = true;
    await radio.updateComplete;
    expect(input?.checked).toBe(true);
  });
});

describe('normalizeWiRadioProps', () => {
  test('falls back to defaults for invalid enum values', () => {
    expect(
      normalizeWiRadioProps(
        {
          size: 'huge',
          usage: 'bad',
          iconPosition: 'middle',
          readOnly: 'true',
        },
        { warn: false },
      ),
    ).toMatchObject({
      size: WiRadioDefaults.size,
      usage: WiRadioDefaults.usage,
      iconPosition: WiRadioDefaults.iconPosition,
      readOnly: true,
      disabled: true,
    });
  });
});

describe('wi-radio-group', () => {
  test('renders data options and emits group value change', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.name = 'plan';
    group.value = 'basic';
    group.options = [
      { label: 'Basic', value: 'basic' },
      { label: 'Pro', value: 'pro' },
    ];
    const change = vi.fn();
    group.addEventListener('wi-value-change', change);

    document.body.append(group);
    await group.updateComplete;

    const radios = group.shadowRoot?.querySelectorAll('wi-radio');
    expect(radios?.length).toBe(2);
    expect(radios?.[0]?.checked).toBe(true);

    radios?.[1]?.dispatchEvent(
      new CustomEvent('wi-value-change', {
        bubbles: true,
        composed: true,
        detail: { name: 'plan', value: 'pro', label: 'Pro' },
      }),
    );

    expect(group.value).toBe('pro');
    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'plan', value: 'pro', label: 'Pro' },
      }),
    );
  });

  test('does not push required onto every item; the group carries aria-required instead (P0 #3)', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.required = true;
    group.options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ];

    document.body.append(group);
    await group.updateComplete;

    const radios = group.shadowRoot?.querySelectorAll<WiRadio>('wi-radio');
    expect(radios?.[0]?.required).not.toBe(true);
    expect(radios?.[1]?.required).not.toBe(true);

    const wiGroup = group.shadowRoot?.querySelector('wi-group');
    expect(wiGroup?.getAttribute('aria-required')).toBe('true');
  });

  test('lays the prompt out below the group, not beside it (P0 #4)', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.options = [{ label: 'A', value: 'a' }];
    group.prompt = 'Helper text';

    document.body.append(group);
    await group.updateComplete;

    expect(getComputedStyle(group).flexDirection).toBe('column');
  });

  test('renders button mode as wi-button options', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.button = { shape: 'capsule', size: 'small' };
    group.options = [{ label: 'A', value: 'a' }];

    document.body.append(group);
    await group.updateComplete;

    expect(group.shadowRoot?.querySelector('wi-button')?.shape).toBe('capsule');
  });

  test('normalizes group contract and schema', () => {
    expect(
      normalizeWiRadioGroupProps(
        {
          options: [{ label: 'A' }, { label: 'A' }],
          button: { shape: 'capsule' },
        },
        { warn: false },
      ).options,
    ).toHaveLength(2);
    expect(wiRadioSchema.additionalProperties).toBe(false);
    expect(wiRadioGroupSchema.properties.options.type).toBe('array');
  });
});
