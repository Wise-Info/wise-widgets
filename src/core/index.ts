/**
 * Single source of truth for Wise Widgets components.
 * Specs are written with zod/mini (re-exported as `z`) + `prop()`.
 */
export * as z from 'zod/mini';
export * from './element';
export { formatJsonSchemaType, kebabCase } from './introspect';
export {
  formatIssue,
  type WiIssue,
  type WiIssueReport,
  type WiNormalizeOptions,
} from './normalize';
export { type PromptLike, promptProps, renderPrompt } from './prompt';
export { iconPropsSchema, isSafeUrl, nonEmptyString, safeUrl } from './schemas';
export * from './spec';
