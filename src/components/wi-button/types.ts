import { CommonSizeEnums, CommonUsageEnums, type TextTransform } from '#types';

export const WiButtonPropEnum = {
  element: ['button', 'a'] as const,
  target: ['_self', '_blank', '_parent', '_top'] as const,
  type: ['text', 'minor', 'major', 'reset', 'button', 'submit'] as const,
  shape: ['rectangle', 'rounded', 'capsule', 'line'] as const,
  size: [...CommonSizeEnums, 'micro', 'macro'] as const,
  state: [
    'default',
    'inactive',
    'active',
    'running',
    'disabled',
    'error',
  ] as const,
  usage: ['normal', ...CommonUsageEnums, 'muted'] as const,
  iconPosition: ['start', 'end'] as const,
} as const;

export type WiButtonElement = (typeof WiButtonPropEnum.element)[number];
export type WiButtonTarget = (typeof WiButtonPropEnum.target)[number];
export type WiButtonType = (typeof WiButtonPropEnum.type)[number];
export type WiButtonShape = (typeof WiButtonPropEnum.shape)[number];
export type WiButtonSize = (typeof WiButtonPropEnum.size)[number];
export type WiButtonState = (typeof WiButtonPropEnum.state)[number];
export type WiButtonUsage = (typeof WiButtonPropEnum.usage)[number];
export type WiButtonIconPosition =
  (typeof WiButtonPropEnum.iconPosition)[number];

export interface WiButtonProps {
  element: WiButtonElement;
  href?: string;
  target: WiButtonTarget | string;
  type: WiButtonType;
  shape: WiButtonShape;
  size: WiButtonSize;
  state: WiButtonState;
  usage: WiButtonUsage;
  block?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;

  label: string;
  icon?: string;
  iconPosition?: WiButtonIconPosition;
  iconOnly?: boolean;
  textTransform?: TextTransform;

  events: Record<string, EventListener>;
}
