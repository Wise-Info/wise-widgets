import { wiIconSchema } from '../wi-icon';
import { WiRadioDefaults, WiRadioPropEnum } from './types';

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

export type WiRadioSchema = typeof wiRadioSchema;
