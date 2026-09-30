import {
  WiRadioDefaults,
  WiRadioPropEnum,
  type WiRadioProps,
  type WiRadioValue,
} from './types';

export interface NormalizeWiRadioOptions {
  warn?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function warnInvalid(message: string, options: NormalizeWiRadioOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-radio] ${message}`);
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

function optionalLabel(value: unknown): string | number | undefined {
  return typeof value === 'string' || typeof value === 'number' ? value : undefined;
}

function valueValue(value: unknown): WiRadioValue | undefined {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  return undefined;
}

function iconValue(value: unknown): WiRadioProps['icon'] {
  if (typeof value === 'string' && value.trim()) return value.trim();
  if (isRecord(value)) return { ...value } as WiRadioProps['icon'];
  return undefined;
}

export function normalizeWiRadioProps(
  input: unknown,
  options: NormalizeWiRadioOptions = {},
): Required<Omit<WiRadioProps, 'name' | 'label' | 'value' | 'icon'>> &
  Pick<WiRadioProps, 'name' | 'label' | 'value' | 'icon'> {
  const value = isRecord(input) ? input : {};
  const label = optionalLabel(value.label);
  const radioValue = valueValue(value.value) ?? label;
  const readOnly = booleanValue(value.readOnly, WiRadioDefaults.readOnly);

  if (radioValue === undefined && label === undefined) {
    warnInvalid('Radio should provide label or value.', options);
  }

  return {
    name: optionalString(value.name),
    label,
    value: radioValue,
    checked: booleanValue(value.checked, WiRadioDefaults.checked),
    required: booleanValue(value.required, WiRadioDefaults.required),
    readOnly,
    disabled: booleanValue(value.disabled, WiRadioDefaults.disabled) || readOnly,
    size: enumValue(value.size, WiRadioPropEnum.size, WiRadioDefaults.size),
    usage: enumValue(value.usage, WiRadioPropEnum.usage, WiRadioDefaults.usage),
    icon: iconValue(value.icon),
    iconPosition: enumValue(
      value.iconPosition,
      WiRadioPropEnum.iconPosition,
      WiRadioDefaults.iconPosition,
    ),
    iconOnly: booleanValue(value.iconOnly, WiRadioDefaults.iconOnly),
  };
}
