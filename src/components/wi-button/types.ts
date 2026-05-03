import { CommonSizeEnums, CommonUsageEnums, type TextTransform } from '#types';
import type { WiIconProps } from '../wi-icon';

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
  element?: WiButtonElement;
  href?: string;
  target?: WiButtonTarget | string;
  type?: WiButtonType;
  shape?: WiButtonShape;
  size?: WiButtonSize;
  state?: WiButtonState;
  usage?: WiButtonUsage;
  block?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;

  label?: string;
  value?: string;
  icon?: string | Partial<WiIconProps>;
  iconPosition?: WiButtonIconPosition;
  iconOnly?: boolean;
  textTransform?: TextTransform;
}

export const WiButtonDefaults = {
  element: 'button',
  target: '_self',
  type: 'button',
  shape: 'rounded',
  size: 'middle',
  state: 'default',
  usage: 'normal',
  block: false,
  disabled: false,
  autoFocus: false,
  label: '',
  iconPosition: 'start',
  iconOnly: false,
} as const satisfies Required<
  Omit<WiButtonProps, 'href' | 'value' | 'icon' | 'textTransform'>
>;

export interface WiButtonClickDetail {
  label: string;
  value?: string;
  href?: string;
}

export type WiButtonResolvedProps = Required<
  Omit<WiButtonProps, 'href' | 'value' | 'icon' | 'textTransform'>
> &
  Pick<WiButtonProps, 'href' | 'value' | 'icon' | 'textTransform'>;

export interface WiButtonGroupItem extends WiButtonProps {
  id?: string;
}

export interface WiButtonGroupProps {
  label?: string;
  required?: boolean;
  inline?: boolean;
  gap?: import('../wi-group').WiGroupGap;
  direction?: import('../wi-group').WiGroupDirection;
  justify?: import('../wi-group').WiGroupJustify;
  wrap?: import('../wi-group').WiGroupWrap;
  items?: WiButtonGroupItem[];
  itemsProps?: Partial<WiButtonProps>;
  whole?: boolean;
  disabled?: boolean;
}

export const WiButtonGroupDefaults = {
  required: false,
  inline: false,
  gap: '2',
  direction: 'row',
  justify: 'start',
  wrap: 'wrap',
  items: [],
  itemsProps: {},
  whole: false,
  disabled: false,
} as const satisfies Required<Omit<WiButtonGroupProps, 'label'>>;
