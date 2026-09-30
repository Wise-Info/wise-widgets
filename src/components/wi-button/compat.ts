/**
 * Legacy public names, all derived from `wiButtonSpec`. Kept so consumers
 * (and wi-button-group / wi-radio-group) keep compiling. New code should use
 * the spec directly: `wiButtonSpec.enums`, `wiButtonSpec.normalize()`, ...
 */
import type {
  WiEventDetail,
  WiJsonSchema,
  WiNormalizeOptions,
  WiPropsInput,
  WiPropsResolved,
} from '#core';
import { WI_BUTTON_TARGETS, wiButtonSpec } from './spec';

type Spec = typeof wiButtonSpec;

export type WiButtonProps = WiPropsInput<Spec>;
export type WiButtonResolvedProps = WiPropsResolved<Spec>;
export type WiButtonClickDetail = WiEventDetail<Spec, 'wi-button-click'>;
export type NormalizeWiButtonOptions = WiNormalizeOptions;

export const WiButtonPropEnum = {
  ...wiButtonSpec.enums,
  target: WI_BUTTON_TARGETS,
};
export const WiButtonDefaults = wiButtonSpec.defaults;

export type WiButtonElement = (typeof WiButtonPropEnum.element)[number];
export type WiButtonTarget = (typeof WiButtonPropEnum.target)[number];
export type WiButtonType = (typeof WiButtonPropEnum.type)[number];
export type WiButtonShape = (typeof WiButtonPropEnum.shape)[number];
export type WiButtonSize = (typeof WiButtonPropEnum.size)[number];
export type WiButtonState = (typeof WiButtonPropEnum.state)[number];
export type WiButtonUsage = (typeof WiButtonPropEnum.usage)[number];
export type WiButtonIconPosition =
  (typeof WiButtonPropEnum.iconPosition)[number];

export const normalizeWiButtonProps = (
  input: unknown,
  options?: NormalizeWiButtonOptions,
): WiButtonResolvedProps => wiButtonSpec.normalize(input, options);

/** JSON Schema without `$schema`, so it can be embedded (e.g. by wi-button-group). */
export const wiButtonSchema: WiJsonSchema = (() => {
  const { $schema: _, ...schema } = wiButtonSpec.jsonSchema();
  return schema;
})();
export type WiButtonSchema = typeof wiButtonSchema;
