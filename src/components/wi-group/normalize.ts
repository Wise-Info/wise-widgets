import { WiGroupDefaults, WiGroupPropEnum, type WiGroupItem, type WiGroupProps } from './types';

export interface NormalizeWiGroupOptions {
  warn?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function warnInvalid(message: string, options: NormalizeWiGroupOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-group] ${message}`);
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

function normalizeItem(input: unknown, options: NormalizeWiGroupOptions): WiGroupItem | undefined {
  if (!isRecord(input)) {
    warnInvalid('Group items must be objects.', options);
    return undefined;
  }

  const kind = enumValue(input.kind, WiGroupPropEnum.itemKind, 'text');
  const id = optionalString(input.id);

  if (kind === 'text') {
    return {
      kind,
      id,
      label: optionalString(input.label) ?? '',
    };
  }

  const props = isRecord(input.props) ? { ...input.props } : {};
  return { kind, id, props };
}

export function normalizeWiGroupProps(
  input: unknown,
  options: NormalizeWiGroupOptions = {},
): Required<Omit<WiGroupProps, 'label'>> & Pick<WiGroupProps, 'label'> {
  const value = isRecord(input) ? input : {};
  const rawItems = Array.isArray(value.items) ? value.items : WiGroupDefaults.items;

  return {
    label: optionalString(value.label),
    layout: enumValue(value.layout, WiGroupPropEnum.layout, WiGroupDefaults.layout),
    columns: enumValue(value.columns, WiGroupPropEnum.columns, WiGroupDefaults.columns),
    required: booleanValue(value.required, WiGroupDefaults.required),
    inline: booleanValue(value.inline, WiGroupDefaults.inline),
    gap: enumValue(value.gap, WiGroupPropEnum.gap, WiGroupDefaults.gap),
    direction: enumValue(value.direction, WiGroupPropEnum.direction, WiGroupDefaults.direction),
    alignItems: enumValue(value.alignItems, WiGroupPropEnum.align, WiGroupDefaults.alignItems),
    justifyContent: enumValue(value.justifyContent, WiGroupPropEnum.justify, WiGroupDefaults.justifyContent),
    justifyItems: enumValue(value.justifyItems, WiGroupPropEnum.justifyItems, WiGroupDefaults.justifyItems),
    fullWidth: booleanValue(value.fullWidth, WiGroupDefaults.fullWidth),
    wrap: enumValue(value.wrap, WiGroupPropEnum.wrap, WiGroupDefaults.wrap),
    items: rawItems
      .map((item) => normalizeItem(item, options))
      .filter((item): item is WiGroupItem => Boolean(item)),
  };
}
