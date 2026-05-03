export const WiIconPropEnum = {
  type: ['font'] as const,
  size: [
    'inherit',
    'micro',
    'mini',
    'small',
    'middle',
    'large',
    'extra',
    'macro',
  ] as const,
  weight: [
    '100',
    '200',
    '300',
    '400',
    '500',
    '600',
    '700',
    'thin',
    'hairline',
    'extra-light',
    'ultra-light',
    'light',
    'normal',
    'regular',
    'medium',
    'semi-bold',
    'demi-bold',
    'semibold',
    'demibold',
    'bold',
  ] as const,
} as const;

export type WiIconType = (typeof WiIconPropEnum.type)[number];
export type WiIconSizeToken = (typeof WiIconPropEnum.size)[number];
export type WiIconSize = WiIconSizeToken | number;
export type WiIconWeightToken = (typeof WiIconPropEnum.weight)[number];
export type WiIconWeight = WiIconWeightToken | number;
export type WiIconWeightText =
  | 'thin'
  | 'hairline'
  | 'extra-light'
  | 'ultra-light'
  | 'light'
  | 'normal'
  | 'regular'
  | 'medium'
  | 'semi-bold'
  | 'demi-bold'
  | 'semibold'
  | 'demibold'
  | 'bold';

export interface WiIconProps {
  type?: WiIconType;
  icon: string;
  label?: string;
  decorative?: boolean;
  size?: WiIconSize;
  weight?: WiIconWeight;
}

export const WiIconDefaults = {
  type: 'font',
  icon: 'e88a',
  decorative: true,
  size: 'middle',
  weight: '200',
} as const satisfies Required<Omit<WiIconProps, 'label'>>;

export const WI_ICON_FONT_CODE_POINT_PATTERN = /^[0-9A-Fa-f]{4}$/;
export const WI_ICON_MIN_SIZE = 8;
export const WI_ICON_MAX_SIZE = 128;
export const WI_ICON_MIN_WEIGHT = 100;
export const WI_ICON_MAX_WEIGHT = 700;

export const WiIconWeightTextValueMap = {
  thin: 100,
  hairline: 100,
  'extra-light': 200,
  'ultra-light': 200,
  light: 300,
  normal: 400,
  regular: 400,
  medium: 500,
  'semi-bold': 600,
  'demi-bold': 600,
  semibold: 600,
  demibold: 600,
  bold: 700,
} as const satisfies Record<WiIconWeightText, number>;
