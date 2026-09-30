import { wiGroupSchema } from '../wi-group';
import { wiRadioSchema } from '../wi-radio/schema';
import { WiRadioGroupDefaults } from './types';

export const wiRadioGroupSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    label: wiGroupSchema.properties.label,
    name: { type: 'string' },
    value: {
      anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
    },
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

export type WiRadioGroupSchema = typeof wiRadioGroupSchema;
