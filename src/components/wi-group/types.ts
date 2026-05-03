export const WiGroupPropEnum = {
  gap: [
    '0',
    '1',
    '2',
    '3',
    '4',
    'no',
    'xs',
    'sm',
    'md',
    'lg',
    'xl',
  ] as const,
  direction: ['row', 'row-reverse', 'column', 'column-reverse'] as const,
  justify: [
    'start',
    'end',
    'center',
    'space-between',
    'space-around',
    'space-evenly',
  ] as const,
  wrap: ['nowrap', 'wrap', 'wrap-reverse'] as const,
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
  required?: boolean;
  inline?: boolean;
  gap?: WiGroupGap;
  direction?: WiGroupDirection;
  justify?: WiGroupJustify;
  wrap?: WiGroupWrap;
  items?: WiGroupItem[];
}

export const WiGroupDefaults = {
  required: false,
  inline: false,
  gap: '1',
  direction: 'row',
  justify: 'start',
  wrap: 'wrap',
  items: [],
} as const satisfies Required<Omit<WiGroupProps, 'label'>>;
