import type { WiButtonShape, WiButtonSize } from '../wi-button';
import type { WiGroupDirection, WiGroupGap, WiGroupJustify, WiGroupWrap } from '../wi-group';
import type { WiRadioProps, WiRadioValue } from '../wi-radio';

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
