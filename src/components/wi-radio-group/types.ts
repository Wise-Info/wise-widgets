import type { WiButtonShape, WiButtonSize } from '../wi-button';
import type { WiGroupDirection, WiGroupGap, WiGroupJustify, WiGroupWrap } from '../wi-group';
import type { WiRadioProps, WiRadioValue } from '../wi-radio';

export interface WiRadioGroupOption extends WiRadioProps {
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
  layout?: 'flex' | 'grid';
  columns?: import('../wi-group').WiGroupProps['columns'];
  alignItems?: import('../wi-group').WiGroupProps['alignItems'];
  justifyContent?: import('../wi-group').WiGroupProps['justifyContent'];
  justifyItems?: import('../wi-group').WiGroupProps['justifyItems'];
  fullWidth?: boolean;
  inline?: boolean;
  gap?: WiGroupGap;
  direction?: WiGroupDirection;
  wrap?: WiGroupWrap;
  options?: WiRadioGroupOption[];
  optionsProps?: Partial<WiRadioProps>;
  button?: WiRadioGroupButton;
  whole?: boolean;
  error?: boolean;
  prompt?: string;
}

export const WiRadioGroupDefaults = {
  required: false,
  readOnly: false,
  disabled: false,
  layout: 'flex',
  columns: '1',
  alignItems: 'stretch',
  justifyContent: 'start',
  justifyItems: 'stretch',
  fullWidth: false,
  inline: false,
  gap: '2',
  direction: 'row',
  wrap: 'nowrap',
  options: [],
  optionsProps: {},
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
