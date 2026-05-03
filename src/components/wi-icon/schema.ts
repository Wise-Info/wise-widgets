import {
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconDefaults,
  WiIconPropEnum,
} from './types';

export const wiIconSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    type: {
      enum: WiIconPropEnum.type,
      description:
        'Icon render mode. This release supports only font icons backed by Google Material Symbols code points.',
      default: WiIconDefaults.type,
    },
    icon: {
      type: 'string',
      pattern: '^[0-9A-Fa-f]{4}$',
      description:
        'Four-digit hexadecimal Google Material Symbols code point, for example "e88a". Invalid values fall back to the default icon.',
      default: WiIconDefaults.icon,
    },
    label: {
      type: 'string',
      description:
        'Accessible name and title text. Required when decorative is false.',
    },
    decorative: {
      type: 'boolean',
      description:
        'Whether the icon is decorative. Decorative icons are hidden from assistive technology.',
      default: WiIconDefaults.decorative,
    },
    size: {
      anyOf: [
        { enum: WiIconPropEnum.size },
        {
          type: 'integer',
          minimum: WI_ICON_MIN_SIZE,
          maximum: WI_ICON_MAX_SIZE,
        },
      ],
      description:
        'Tokenized icon size or integer pixel size. Use inherit to align with surrounding text.',
      default: WiIconDefaults.size,
    },
    weight: {
      anyOf: [
        { enum: WiIconPropEnum.weight },
        {
          type: 'integer',
          minimum: WI_ICON_MIN_WEIGHT,
          maximum: WI_ICON_MAX_WEIGHT,
        },
      ],
      description:
        'CSS common font-weight name or integer font variation weight. Applies only to font icons.',
      default: WiIconDefaults.weight,
    },
  },
  required: ['icon'],
} as const;

export type WiIconSchema = typeof wiIconSchema;
