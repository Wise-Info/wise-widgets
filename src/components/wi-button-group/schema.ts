import { wiGroupSchema } from '../wi-group';
import { wiButtonSchema } from '../wi-button/compat';
import { WiButtonGroupDefaults } from './types';

export const wiButtonGroupSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    label: wiGroupSchema.properties.label,
    required: wiGroupSchema.properties.required,
    inline: wiGroupSchema.properties.inline,
    gap: wiGroupSchema.properties.gap,
    direction: wiGroupSchema.properties.direction,
    layout: wiGroupSchema.properties.layout,
    columns: wiGroupSchema.properties.columns,
    alignItems: wiGroupSchema.properties.alignItems,
    justifyContent: wiGroupSchema.properties.justifyContent,
    justifyItems: wiGroupSchema.properties.justifyItems,
    fullWidth: wiGroupSchema.properties.fullWidth,
    wrap: wiGroupSchema.properties.wrap,
    items: {
      type: 'array',
      description: 'Button item props. Item props override itemsProps; group disabled wins.',
      items: {
        ...wiButtonSchema,
        properties: {
          id: { type: 'string' },
          ...wiButtonSchema.properties,
        },
      },
      default: WiButtonGroupDefaults.items,
    },
    itemsProps: {
      ...wiButtonSchema,
      description: 'Shared props applied to every button before item-specific props.',
      default: WiButtonGroupDefaults.itemsProps,
    },
    whole: {
      type: 'boolean',
      description: 'Fuse adjacent buttons into a segmented control when gap is 0.',
      default: WiButtonGroupDefaults.whole,
    },
    disabled: {
      type: 'boolean',
      description: 'Disable all buttons in the group.',
      default: WiButtonGroupDefaults.disabled,
    },
  },
} as const;

export type WiButtonGroupSchema = typeof wiButtonGroupSchema;
