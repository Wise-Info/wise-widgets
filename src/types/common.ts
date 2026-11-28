export const CommonSizeEnums = [
  // 'micro',
  'mini',
  'small',
  'middle',
  'large',
  'extra',
  // 'macro',
] as const;

export type CommonSize = (typeof CommonSizeEnums)[number];

/**
 * Design Philosophy: Usage vs Feedback
 *
 * These terms describe the *intent* or *prediction* of an action, rather than
 * the *feedback* or *result* of an action.
 *
 * - safe    vs success: "This action is safe/constructive to perform."
 * - notice  vs info:    "This action requires attention."
 * - caution vs warning: "Think before you click; proceed with care."
 * - danger  vs error:   "This action is destructive or risky."
 */
export const CommonUsageEnums = [
  'normal',
  'safe', // for success or positive
  'notice', // for notice or neutral
  'caution', // for caution or warning
  'danger', // for danger or error
] as const;

export type CommonUsage = (typeof CommonUsageEnums)[number];

export const CommonStateEnums = [
  'normal',
  'success',
  'warning',
  'error',
] as const;

export type CommonState = (typeof CommonStateEnums)[number];

/**
 * Prompt/helper-text tint. Shared by any component with an `error` +
 * `prompt` + `promptLevel` trio (wi-input, wi-checkbox-group, wi-switch, ...).
 * `promptLevel` defaults to `danger` when `error` is set, muted otherwise.
 */
export const CommonPromptLevelEnums = [
  'safe',
  'notice',
  'caution',
  'danger',
] as const;

export type CommonPromptLevel = (typeof CommonPromptLevelEnums)[number];

/**
 * Size scale used by form controls that drop `micro`/`mini`/`macro` from
 * `CommonSizeEnums` (wi-input, wi-checkbox, wi-switch, ...).
 */
export const FormSizeEnums = ['small', 'middle', 'large', 'extra'] as const;

export type FormSize = (typeof FormSizeEnums)[number];

/** Numeric gap token scale (`--gap-0`..`--gap-4`). Shared by layout/grouping components. */
export const CommonGapEnums = ['0', '1', '2', '3', '4'] as const;

export type CommonGap = (typeof CommonGapEnums)[number];

export const textTransformEnums = [
  'none',
  'capitalize',
  'uppercase',
  'lowercase',
] as const;

export type TextTransform = (typeof textTransformEnums)[number];
