import { afterEach, describe, expect, test, vi } from 'vitest';

import {
  WiRadioDefaults,
  normalizeWiRadioGroupProps,
  normalizeWiRadioProps,
  wiRadioGroupSchema,
  wiRadioSchema,
  type WiRadio,
  type WiRadioGroup,
} from '#components';

import '../../../src/components/wi-radio/wi-radio';
import '../../../src/components/wi-radio/wi-radio-group';
import '../../../src/styles/index.scss';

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
  test('renders data items and emits group value change', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.name = 'plan';
    group.value = 'basic';
    group.items = [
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

  test('renders button mode as wi-button items', async () => {
    const group = document.createElement('wi-radio-group') as WiRadioGroup;
    group.button = { shape: 'capsule', size: 'small' };
    group.items = [{ label: 'A', value: 'a' }];

    document.body.append(group);
    await group.updateComplete;

    expect(group.shadowRoot?.querySelector('wi-button')?.shape).toBe('capsule');
  });

  test('normalizes group contract and schema', () => {
    expect(
      normalizeWiRadioGroupProps({
        items: [{ label: 'A' }, { label: 'A' }],
        button: { shape: 'capsule' },
      }, { warn: false }).items,
    ).toHaveLength(2);
    expect(wiRadioSchema.additionalProperties).toBe(false);
    expect(wiRadioGroupSchema.properties.items.type).toBe('array');
  });
});
