import { textTransformEnums } from '#types';
import { wiIconSchema } from '../wi-icon';
import { WiButtonDefaults, WiButtonPropEnum } from './types';

export const wiButtonSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    element: {
      enum: WiButtonPropEnum.element,
      description: 'Render as a native button or anchor. href also forces anchor rendering.',
      default: WiButtonDefaults.element,
    },
    href: {
      type: 'string',
      description: 'Anchor href. When provided, wi-button renders an <a>.',
    },
    target: {
      enum: WiButtonPropEnum.target,
      default: WiButtonDefaults.target,
    },
    type: {
      enum: WiButtonPropEnum.type,
      description: 'Visual type and, for submit/reset, native button type.',
      default: WiButtonDefaults.type,
    },
    shape: {
      enum: WiButtonPropEnum.shape,
      default: WiButtonDefaults.shape,
    },
    size: {
      enum: WiButtonPropEnum.size,
      default: WiButtonDefaults.size,
    },
    state: {
      enum: WiButtonPropEnum.state,
      default: WiButtonDefaults.state,
    },
    usage: {
      enum: WiButtonPropEnum.usage,
      description: 'Semantic intent. Use danger only for destructive or risky actions.',
      default: WiButtonDefaults.usage,
    },
    block: { type: 'boolean', default: WiButtonDefaults.block },
    disabled: { type: 'boolean', default: WiButtonDefaults.disabled },
    autoFocus: { type: 'boolean', default: WiButtonDefaults.autoFocus },
    label: {
      type: 'string',
      description: 'Primary text label. Required for iconOnly accessibility.',
      default: WiButtonDefaults.label,
    },
    value: {
      type: 'string',
      description: 'Optional stable value included in wi-button-click detail.',
    },
    icon: {
      anyOf: [{ type: 'string' }, wiIconSchema],
      description: 'Material Symbols code point or wi-icon props object.',
    },
    iconPosition: {
      enum: WiButtonPropEnum.iconPosition,
      default: WiButtonDefaults.iconPosition,
    },
    iconOnly: {
      type: 'boolean',
      default: WiButtonDefaults.iconOnly,
    },
    textTransform: {
      enum: textTransformEnums,
      description: 'Text casing transform token.',
    },
  },
} as const;

export type WiButtonSchema = typeof wiButtonSchema;
