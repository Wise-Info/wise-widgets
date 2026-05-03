import { wiGroupSchema } from '../wi-group';
import { wiIconSchema } from '../wi-icon';
import { WiRadioDefaults, WiRadioGroupDefaults, WiRadioPropEnum } from './types';

const radioValueSchema = {
  anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
} as const;

export const wiRadioSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    name: { type: 'string' },
    label: { anyOf: [{ type: 'string' }, { type: 'number' }] },
    value: radioValueSchema,
    checked: { type: 'boolean', default: WiRadioDefaults.checked },
    required: { type: 'boolean', default: WiRadioDefaults.required },
    readOnly: { type: 'boolean', default: WiRadioDefaults.readOnly },
    disabled: { type: 'boolean', default: WiRadioDefaults.disabled },
    size: { enum: WiRadioPropEnum.size, default: WiRadioDefaults.size },
    usage: { enum: WiRadioPropEnum.usage, default: WiRadioDefaults.usage },
    icon: { anyOf: [{ type: 'string' }, wiIconSchema] },
    iconPosition: {
      enum: WiRadioPropEnum.iconPosition,
      default: WiRadioDefaults.iconPosition,
    },
    iconOnly: { type: 'boolean', default: WiRadioDefaults.iconOnly },
  },
} as const;

export const wiRadioGroupSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    label: wiGroupSchema.properties.label,
    name: { type: 'string' },
    value: radioValueSchema,
    required: wiGroupSchema.properties.required,
    readOnly: { type: 'boolean', default: WiRadioGroupDefaults.readOnly },
    disabled: { type: 'boolean', default: WiRadioGroupDefaults.disabled },
    inline: wiGroupSchema.properties.inline,
    gap: wiGroupSchema.properties.gap,
    direction: wiGroupSchema.properties.direction,
    justify: wiGroupSchema.properties.justify,
    wrap: wiGroupSchema.properties.wrap,
    items: {
      type: 'array',
      description: 'Radio options. Each item must have a stable value or label.',
      items: {
        ...wiRadioSchema,
        properties: {
          id: { type: 'string' },
          ...wiRadioSchema.properties,
        },
      },
      default: WiRadioGroupDefaults.items,
    },
    itemsProps: {
      ...wiRadioSchema,
      description: 'Shared props applied before item-specific props.',
      default: WiRadioGroupDefaults.itemsProps,
    },
    button: {
      anyOf: [
        { type: 'boolean' },
        {
          type: 'object',
          additionalProperties: false,
          properties: {
            shape: { enum: ['rectangle', 'rounded', 'capsule', 'line'] },
            size: { enum: ['micro', 'mini', 'small', 'middle', 'large', 'extra', 'macro'] },
          },
        },
      ],
      default: WiRadioGroupDefaults.button,
    },
    whole: { type: 'boolean', default: WiRadioGroupDefaults.whole },
    error: { type: 'boolean', default: WiRadioGroupDefaults.error },
    prompt: { type: 'string' },
  },
} as const;

export type WiRadioSchema = typeof wiRadioSchema;
export type WiRadioGroupSchema = typeof wiRadioGroupSchema;
