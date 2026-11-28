import { html, nothing, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import * as z from 'zod/mini';

import { CommonPromptLevelEnums } from '#types';

import { nonEmptyString } from './schemas';
import { prop } from './spec';

/**
 * Shared `{ error, prompt, promptLevel }` prop trio for the "helper/validation
 * text below the control" pattern (wi-input, wi-checkbox-group, wi-switch, ...).
 * Spread into a component's `props: {...}`.
 */
export function promptProps() {
  return {
    error: prop(z.boolean(), {
      default: false,
      description:
        'Marks the field invalid (sets aria-invalid, colors the prompt danger by default).',
    }),
    prompt: prop(nonEmptyString(), {
      description: 'Helper/validation text rendered below the control.',
    }),
    promptLevel: prop(z.enum(CommonPromptLevelEnums), {
      description:
        'Prompt color. Defaults to danger when error is set, muted otherwise.',
    }),
  };
}

/** Minimal shape `renderPrompt` needs; matches the props returned by `promptProps()`. */
export interface PromptLike {
  error: boolean;
  prompt?: string;
  promptLevel?: (typeof CommonPromptLevelEnums)[number];
}

/**
 * Render the shared prompt/helper text below a control: muted by default,
 * tinted by `--wi-prompt-color` (which each component maps from its own
 * usage/error/promptLevel state via `src/styles/components/_prompt.scss`).
 * Returns `nothing` when there is no prompt text, so it can be used directly
 * inside a Lit template.
 */
export function renderPrompt(
  props: PromptLike,
  id?: string,
): TemplateResult | typeof nothing {
  if (!props.prompt) return nothing;
  return html`<div
    id=${ifDefined(id)}
    part="prompt"
    class="wi-prompt"
    title=${props.prompt}
  >${props.prompt}</div>`;
}
