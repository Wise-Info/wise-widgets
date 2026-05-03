import {
  WI_ICON_FONT_CODE_POINT_PATTERN,
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconDefaults,
  WiIconPropEnum,
  WiIconWeightTextValueMap,
  type WiIconProps,
  type WiIconSize,
  type WiIconType,
  type WiIconWeight,
} from './types';

export interface NormalizeWiIconOptions {
  warn?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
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

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}

function booleanValue(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value === 'true') return true;
    if (value === 'false') return false;
  }
  return fallback;
}

function sizeValue(
  value: unknown,
  fallback: WiIconSize,
  options: NormalizeWiIconOptions,
): WiIconSize {
  if (
    typeof value === 'string' &&
    (WiIconPropEnum.size as readonly string[]).includes(value)
  ) {
    return value as WiIconSize;
  }

  const numericValue =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim()
        ? Number(value)
        : Number.NaN;

  if (
    Number.isInteger(numericValue) &&
    numericValue >= WI_ICON_MIN_SIZE &&
    numericValue <= WI_ICON_MAX_SIZE
  ) {
    return numericValue;
  }

  if (value !== undefined) {
    warnInvalid(
      `Invalid size "${String(value)}". Expected a size token or an integer from ${WI_ICON_MIN_SIZE} to ${WI_ICON_MAX_SIZE}.`,
      options,
    );
  }

  return fallback;
}

export function resolveWiIconWeightValue(weight: WiIconWeight): number {
  if (typeof weight === 'number') return weight;

  const textValue =
    WiIconWeightTextValueMap[
      weight as keyof typeof WiIconWeightTextValueMap
    ];

  return textValue ?? Number(weight);
}

function weightValue(
  value: unknown,
  fallback: WiIconWeight,
  options: NormalizeWiIconOptions,
): WiIconWeight {
  if (
    typeof value === 'string' &&
    (WiIconPropEnum.weight as readonly string[]).includes(value)
  ) {
    return value as WiIconWeight;
  }

  const numericValue =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim()
        ? Number(value)
        : Number.NaN;

  if (
    Number.isInteger(numericValue) &&
    numericValue >= WI_ICON_MIN_WEIGHT &&
    numericValue <= WI_ICON_MAX_WEIGHT
  ) {
    return numericValue;
  }

  if (value !== undefined) {
    warnInvalid(
      `Invalid weight "${String(value)}". Expected a CSS font-weight absolute keyword or an integer from ${WI_ICON_MIN_WEIGHT} to ${WI_ICON_MAX_WEIGHT}.`,
      options,
    );
  }

  return fallback;
}

function warnInvalid(message: string, options: NormalizeWiIconOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-icon] ${message}`);
}

export function normalizeWiIconProps(
  input: unknown,
  options: NormalizeWiIconOptions = {},
): Required<Omit<WiIconProps, 'label'>> & Pick<WiIconProps, 'label'> {
  const value = isRecord(input) ? input : {};

  const type = enumValue(
    value.type,
    WiIconPropEnum.type,
    WiIconDefaults.type,
  ) as WiIconType;

  const rawIcon = typeof value.icon === 'string' ? value.icon.trim() : '';
  let icon = rawIcon || WiIconDefaults.icon;
  if (!WI_ICON_FONT_CODE_POINT_PATTERN.test(icon)) {
    warnInvalid(
      `Invalid font icon "${rawIcon}". Expected a four-digit hexadecimal code point.`,
      options,
    );
    icon = WiIconDefaults.icon;
  }

  const label = optionalString(value.label);
  let decorative = booleanValue(value.decorative, WiIconDefaults.decorative);
  if (!decorative && !label) {
    warnInvalid(
      'Semantic icons must provide label. Falling back to decorative mode.',
      options,
    );
    decorative = true;
  }

  return {
    type,
    icon,
    label,
    decorative,
    size: sizeValue(value.size, WiIconDefaults.size, options),
    weight: weightValue(value.weight, WiIconDefaults.weight, options),
  };
}
