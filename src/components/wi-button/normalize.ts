import { textTransformEnums, type TextTransform } from '#types';
import {
  WiButtonDefaults,
  WiButtonPropEnum,
  type WiButtonIconPosition,
  type WiButtonProps,
  type WiButtonResolvedProps,
} from './types';

export interface NormalizeWiButtonOptions {
  warn?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function warnInvalid(message: string, options: NormalizeWiButtonOptions) {
  if (options.warn === false) return;
  console.warn(`[wi-button] ${message}`);
}

function enumValue<T extends readonly string[]>(
  value: unknown,
  allowed: T,
  fallback: T[number],
): T[number] {
  return typeof value === 'string' && allowed.includes(value) ? value : fallback;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function stringValue(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function booleanValue(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value === 'true') return true;
    if (value === 'false') return false;
  }
  return fallback;
}

function iconValue(value: unknown): WiButtonProps['icon'] {
  if (typeof value === 'string' && value.trim()) return value.trim();
  if (isRecord(value)) return { ...value } as WiButtonProps['icon'];
  return undefined;
}

export function normalizeWiButtonProps(
  input: unknown,
  options: NormalizeWiButtonOptions = {},
): WiButtonResolvedProps {
  const value = isRecord(input) ? input : {};

  const element = enumValue(value.element, WiButtonPropEnum.element, WiButtonDefaults.element);
  const href = optionalString(value.href);
  const disabled = booleanValue(value.disabled, WiButtonDefaults.disabled);
  const state = enumValue(value.state, WiButtonPropEnum.state, WiButtonDefaults.state);
  const iconOnly = booleanValue(value.iconOnly, WiButtonDefaults.iconOnly);
  const label = stringValue(value.label, WiButtonDefaults.label);

  if (iconOnly && !label) {
    warnInvalid('iconOnly buttons should provide label for aria-label.', options);
  }

  return {
    element,
    href,
    target: stringValue(value.target, WiButtonDefaults.target),
    type: enumValue(value.type, WiButtonPropEnum.type, WiButtonDefaults.type),
    shape: enumValue(value.shape, WiButtonPropEnum.shape, WiButtonDefaults.shape),
    size: enumValue(value.size, WiButtonPropEnum.size, WiButtonDefaults.size),
    state,
    usage: enumValue(value.usage, WiButtonPropEnum.usage, WiButtonDefaults.usage),
    block: booleanValue(value.block, WiButtonDefaults.block),
    disabled: disabled || state === 'disabled',
    autoFocus: booleanValue(value.autoFocus, WiButtonDefaults.autoFocus),
    label,
    value: optionalString(value.value),
    icon: iconValue(value.icon),
    iconPosition: enumValue(
      value.iconPosition,
      WiButtonPropEnum.iconPosition,
      WiButtonDefaults.iconPosition,
    ) as WiButtonIconPosition,
    iconOnly,
    textTransform: enumValue(
      value.textTransform,
      textTransformEnums,
      undefined as unknown as TextTransform,
    ),
  };
}
