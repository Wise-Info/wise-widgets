import { CommonSizeEnums, CommonUsageEnums } from '#types';
import type { WiButtonShape, WiButtonSize } from '../wi-button';
import type { WiIconProps } from '../wi-icon';
import type { WiGroupDirection, WiGroupGap, WiGroupJustify, WiGroupWrap } from '../wi-group';

export const WiRadioPropEnum = {
  size: CommonSizeEnums,
  usage: CommonUsageEnums,
  iconPosition: ['start', 'end'] as const,
} as const;

export type WiRadioValue = string | number | boolean;
export type WiRadioSize = (typeof WiRadioPropEnum.size)[number];
export type WiRadioUsage = (typeof WiRadioPropEnum.usage)[number];
export type WiRadioIconPosition = (typeof WiRadioPropEnum.iconPosition)[number];

export interface WiRadioProps {
  name?: string;
  label?: string | number;
  value?: WiRadioValue;
  checked?: boolean;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  size?: WiRadioSize;
  usage?: WiRadioUsage;
  icon?: string | Partial<WiIconProps>;
  iconPosition?: WiRadioIconPosition;
  iconOnly?: boolean;
}

export const WiRadioDefaults = {
  checked: false,
  required: false,
  readOnly: false,
  disabled: false,
  size: 'middle',
  usage: 'normal',
  iconPosition: 'start',
  iconOnly: false,
} as const satisfies Required<
  Omit<WiRadioProps, 'name' | 'label' | 'value' | 'icon'>
>;

export interface WiRadioGroupItem extends WiRadioProps {
  id?: string;
}

export interface WiRadioGroupButtonMode {
  shape?: WiButtonShape;
  size?: WiButtonSize;
}

export type WiRadioGroupButton = boolean | WiRadioGroupButtonMode;

export interface WiRadioGroupProps {
  label?: string;
  name?: string;
  value?: WiRadioValue;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  inline?: boolean;
  gap?: WiGroupGap;
  direction?: WiGroupDirection;
  justify?: WiGroupJustify;
  wrap?: WiGroupWrap;
  items?: WiRadioGroupItem[];
  itemsProps?: Partial<WiRadioProps>;
  button?: WiRadioGroupButton;
  whole?: boolean;
  error?: boolean;
  prompt?: string;
}

export const WiRadioGroupDefaults = {
  required: false,
  readOnly: false,
  disabled: false,
  inline: false,
  gap: '2',
  direction: 'row',
  justify: 'start',
  wrap: 'wrap',
  items: [],
  itemsProps: {},
  button: false,
  whole: false,
  error: false,
} as const satisfies Required<
  Omit<WiRadioGroupProps, 'label' | 'name' | 'value' | 'prompt'>
>;

export interface WiRadioValueChangeDetail {
  name?: string;
  value: WiRadioValue;
  label?: string | number;
}
