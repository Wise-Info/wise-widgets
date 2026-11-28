import { WiLayoutValues } from '../layout/types';

export const WiGroupPropEnum = {
  ...WiLayoutValues,
  alignItems: WiLayoutValues.align,
  justifyContent: WiLayoutValues.justify,
  itemKind: ['text', 'icon', 'button', 'radio'] as const,
} as const;

export type WiGroupGap = (typeof WiGroupPropEnum.gap)[number];
export type WiGroupDirection = (typeof WiGroupPropEnum.direction)[number];
export type WiGroupJustify = (typeof WiGroupPropEnum.justify)[number];
export type WiGroupWrap = (typeof WiGroupPropEnum.wrap)[number];
export type WiGroupItemKind = (typeof WiGroupPropEnum.itemKind)[number];

export type WiGroupItem =
  | {
      kind?: 'text';
      id?: string;
      label?: string;
    }
  | {
      kind: 'icon' | 'button' | 'radio';
      id?: string;
      props?: Record<string, unknown>;
    };

export interface WiGroupProps {
  label?: string;
  layout?: (typeof WiLayoutValues.layout)[number];
  columns?: (typeof WiLayoutValues.columns)[number];
  required?: boolean;
  inline?: boolean;
  gap?: WiGroupGap;
  direction?: WiGroupDirection;
  alignItems?: (typeof WiLayoutValues.align)[number];
  justifyContent?: WiGroupJustify;
  justifyItems?: (typeof WiLayoutValues.justifyItems)[number];
  fullWidth?: boolean;
  wrap?: WiGroupWrap;
  items?: WiGroupItem[];
}

export const WiGroupDefaults = {
  layout: 'flex',
  columns: '1',
  required: false,
  inline: false,
  gap: '2',
  direction: 'row',
  alignItems: 'stretch',
  justifyContent: 'start',
  justifyItems: 'stretch',
  fullWidth: false,
  wrap: 'nowrap',
  items: [],
} as const satisfies Required<Omit<WiGroupProps, 'label'>>;
