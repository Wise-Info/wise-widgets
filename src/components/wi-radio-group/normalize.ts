import { WiButtonPropEnum } from '../wi-button';
import { WiGroupPropEnum } from '../wi-group';
import { normalizeWiRadioProps, type NormalizeWiRadioOptions } from '../wi-radio/normalize';
import type { WiRadioValue } from '../wi-radio';
import {
  WiRadioGroupDefaults,
  type WiRadioGroupOption,
  type WiRadioGroupProps,
} from './types';

export type { NormalizeWiRadioOptions };

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function enumValue<T extends readonly string[]>(
  value: unknown,
  allowed: T,
  fallback: T[number],
): T[number] {
  return typeof value === 'string' && allowed.includes(value) ? value : fallback;
}

function booleanValue(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value === 'true') return true;
    if (value === 'false') return false;
  }
  return fallback;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function valueValue(value: unknown): WiRadioValue | undefined {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  return undefined;
}

function warnInvalid(message: string, options: NormalizeWiRadioOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-radio-group] ${message}`);
}

function normalizeOptions(value: unknown, options: NormalizeWiRadioOptions): WiRadioGroupOption[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    warnInvalid('Radio group options must be an array.', options);
    return [];
  }

  const seen = new Set<WiRadioValue>();
  const normalizedOptions: WiRadioGroupOption[] = [];

  value.forEach((item, index) => {
    if (!isRecord(item)) {
      warnInvalid(`options[${index}] must be an object.`, options);
      return;
    }

    const normalized = {
      id: optionalString(item.id),
      ...normalizeWiRadioProps(item, options),
    };

    if (normalized.value !== undefined) {
      if (seen.has(normalized.value)) {
        warnInvalid(`Duplicate radio item value "${String(normalized.value)}".`, options);
      }
      seen.add(normalized.value);
    }

    normalizedOptions.push(normalized);
  });

  return normalizedOptions;
}

export function normalizeWiRadioGroupProps(
  input: unknown,
  options: NormalizeWiRadioOptions = {},
): Required<Omit<WiRadioGroupProps, 'label' | 'name' | 'value' | 'prompt'>> &
  Pick<WiRadioGroupProps, 'label' | 'name' | 'value' | 'prompt'> {
  const value = isRecord(input) ? input : {};
  if (booleanValue(value.whole, false) && value.layout === 'grid') {
    warnInvalid('whole uses a single unwrapped flex row; layout=grid is ignored.', options);
  }
  const button = value.button;
  const buttonMode =
    typeof button === 'boolean'
      ? button
      : isRecord(button)
        ? {
            shape: enumValue(button.shape, WiButtonPropEnum.shape, 'rounded'),
            size: enumValue(button.size, WiButtonPropEnum.size, 'middle'),
          }
        : WiRadioGroupDefaults.button;

  return {
    label: optionalString(value.label),
    name: optionalString(value.name),
    value: valueValue(value.value),
    required: booleanValue(value.required, WiRadioGroupDefaults.required),
    readOnly: booleanValue(value.readOnly, WiRadioGroupDefaults.readOnly),
    disabled: booleanValue(value.disabled, WiRadioGroupDefaults.disabled),
    layout: enumValue(value.layout, WiGroupPropEnum.layout, WiRadioGroupDefaults.layout),
    columns: enumValue(value.columns, WiGroupPropEnum.columns, WiRadioGroupDefaults.columns),
    alignItems: enumValue(value.alignItems, WiGroupPropEnum.alignItems, WiRadioGroupDefaults.alignItems),
    justifyContent: enumValue(value.justifyContent, WiGroupPropEnum.justifyContent, WiRadioGroupDefaults.justifyContent),
    justifyItems: enumValue(value.justifyItems, WiGroupPropEnum.justifyItems, WiRadioGroupDefaults.justifyItems),
    fullWidth: booleanValue(value.fullWidth, WiRadioGroupDefaults.fullWidth),
    inline: booleanValue(value.inline, WiRadioGroupDefaults.inline),
    gap: enumValue(value.gap, WiGroupPropEnum.gap, WiRadioGroupDefaults.gap),
    direction: enumValue(value.direction, WiGroupPropEnum.direction, WiRadioGroupDefaults.direction),
    wrap: enumValue(value.wrap, WiGroupPropEnum.wrap, WiRadioGroupDefaults.wrap),
    options: normalizeOptions(value.options, options),
    optionsProps: isRecord(value.optionsProps)
      ? normalizeWiRadioProps(value.optionsProps, options)
      : WiRadioGroupDefaults.optionsProps,
    button: buttonMode,
    whole: booleanValue(value.whole, WiRadioGroupDefaults.whole),
    error: booleanValue(value.error, WiRadioGroupDefaults.error),
    prompt: optionalString(value.prompt),
  };
}
