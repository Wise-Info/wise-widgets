import { WiGroupPropEnum } from '../wi-group';
import {
  WiButtonGroupDefaults,
  type WiButtonGroupItem,
  type WiButtonGroupProps,
} from './types';

export interface NormalizeWiButtonGroupOptions {
  warn?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function warnInvalid(message: string, options: NormalizeWiButtonGroupOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-button-group] ${message}`);
}

function enumValue<T extends readonly string[]>(
  value: unknown,
  allowed: T,
  fallback: T[number],
): T[number] {
  return typeof value === 'string' && allowed.includes(value)
    ? value
    : fallback;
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

function normalizeItems(
  value: unknown,
  options: NormalizeWiButtonGroupOptions,
): WiButtonGroupItem[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    warnInvalid('items must be an array of button prop objects.', options);
    return [];
  }

  const items: WiButtonGroupItem[] = [];

  value.forEach((item, index) => {
    if (!isRecord(item)) {
      warnInvalid(`items[${index}] must be an object.`, options);
      return;
    }

    items.push({
      ...item,
      id: optionalString(item.id),
    } as WiButtonGroupItem);
  });

  return items;
}

export function normalizeWiButtonGroupProps(
  input: unknown,
  options: NormalizeWiButtonGroupOptions = {},
): Required<Omit<WiButtonGroupProps, 'label'>> &
  Pick<WiButtonGroupProps, 'label'> {
  const value = isRecord(input) ? input : {};
  const disabled = booleanValue(value.disabled, WiButtonGroupDefaults.disabled);
  const itemsProps = isRecord(value.itemsProps)
    ? ({ ...value.itemsProps } as WiButtonGroupProps['itemsProps'])
    : WiButtonGroupDefaults.itemsProps;

  return {
    label: optionalString(value.label),
    required: booleanValue(value.required, WiButtonGroupDefaults.required),
    inline: booleanValue(value.inline, WiButtonGroupDefaults.inline),
    gap: enumValue(value.gap, WiGroupPropEnum.gap, WiButtonGroupDefaults.gap),
    direction: enumValue(
      value.direction,
      WiGroupPropEnum.direction,
      WiButtonGroupDefaults.direction,
    ),
    justify: enumValue(
      value.justify,
      WiGroupPropEnum.justify,
      WiButtonGroupDefaults.justify,
    ),
    wrap: enumValue(
      value.wrap,
      WiGroupPropEnum.wrap,
      WiButtonGroupDefaults.wrap,
    ),
    items: normalizeItems(value.items, options),
    itemsProps: itemsProps ?? {},
    whole: booleanValue(value.whole, WiButtonGroupDefaults.whole),
    disabled,
  };
}
