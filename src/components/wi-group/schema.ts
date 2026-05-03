import { WiGroupDefaults, WiGroupPropEnum } from './types';

export const wiGroupSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    label: {
      type: 'string',
      description: 'Optional group label rendered before the grouped controls.',
    },
    required: {
      type: 'boolean',
      description: 'Marks the group label as required. Validation remains the host app responsibility.',
      default: WiGroupDefaults.required,
    },
    inline: {
      type: 'boolean',
      description: 'Use inline-flex host layout.',
      default: WiGroupDefaults.inline,
    },
    gap: {
      enum: WiGroupPropEnum.gap,
      description: 'Spacing token between group items.',
      default: WiGroupDefaults.gap,
    },
    direction: {
      enum: WiGroupPropEnum.direction,
      description: 'Flex direction for grouped items.',
      default: WiGroupDefaults.direction,
    },
    justify: {
      enum: WiGroupPropEnum.justify,
      description: 'Main-axis alignment for grouped items.',
      default: WiGroupDefaults.justify,
    },
    wrap: {
      enum: WiGroupPropEnum.wrap,
      description: 'Flex wrapping behavior.',
      default: WiGroupDefaults.wrap,
    },
    items: {
      type: 'array',
      description:
        'Data-driven group items. Use specialized groups such as wi-button-group or wi-radio-group when all items share one component type.',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          kind: { enum: WiGroupPropEnum.itemKind, default: 'text' },
          id: { type: 'string' },
          label: { type: 'string' },
          props: { type: 'object' },
        },
      },
      default: WiGroupDefaults.items,
    },
  },
} as const;

export type WiGroupSchema = typeof wiGroupSchema;
