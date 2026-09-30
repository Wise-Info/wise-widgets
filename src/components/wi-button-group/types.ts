import type { WiButtonProps } from '../wi-button';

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
