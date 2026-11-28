import type { WiButtonProps } from '../wi-button';

export interface WiButtonGroupItem extends WiButtonProps {
  id?: string;
}

export interface WiButtonGroupProps {
  label?: string;
  required?: boolean;
  layout?: 'flex' | 'grid';
  columns?: import('../wi-group').WiGroupProps['columns'];
  alignItems?: import('../wi-group').WiGroupProps['alignItems'];
  justifyContent?: import('../wi-group').WiGroupProps['justifyContent'];
  justifyItems?: import('../wi-group').WiGroupProps['justifyItems'];
  fullWidth?: boolean;
  inline?: boolean;
  gap?: import('../wi-group').WiGroupGap;
  direction?: import('../wi-group').WiGroupDirection;
  wrap?: import('../wi-group').WiGroupWrap;
  items?: WiButtonGroupItem[];
  itemsProps?: Partial<WiButtonProps>;
  whole?: boolean;
  disabled?: boolean;
}

export const WiButtonGroupDefaults = {
  required: false,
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
  items: [],
  itemsProps: {},
  whole: false,
  disabled: false,
} as const satisfies Required<Omit<WiButtonGroupProps, 'label'>>;
