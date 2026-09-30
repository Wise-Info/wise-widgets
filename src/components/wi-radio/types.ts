import { CommonSizeEnums, CommonUsageEnums } from '#types';
import type { WiIconProps } from '../wi-icon';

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
