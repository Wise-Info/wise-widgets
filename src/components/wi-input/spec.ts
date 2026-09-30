import {
  defineWi,
  nonEmptyString,
  promptProps,
  prop,
  type WiPropsInput,
  z,
} from '#core';
import { CommonUsageEnums, FormSizeEnums } from '#types';

// Simplified from rs-fe-common's InputAdornment: no styles/events/iconPosition
// (agents don't get function props; position is fixed: prefix starts, suffix ends).
const adornment = z.partial(
  z.strictObject({
    icon: z.string(),
    content: z.string(),
  }),
);

export const wiInputSpec = defineWi('wi-input', {
  description:
    'A native <input> with Wise Widgets styling: label, prefix/suffix, clear button and ' +
    'password visibility toggle. Use for a single line of text/number/email/etc. Use wi-textarea ' +
    'for multi-line text.',
  props: {
    label: prop(z.string(), {
      default: '',
      description:
        'Text label rendered next to (or floating inside) the field.',
    }),
    labelInside: prop(z.boolean(), {
      default: false,
      attribute: 'label-inside',
      description: 'Float the label inside the field instead of beside it.',
    }),
    placeholder: prop(z.string(), {
      default: '',
      description: 'Native placeholder text shown when the value is empty.',
    }),
    type: prop(
      z.enum(['text', 'password', 'search', 'email', 'tel', 'url', 'number']),
      {
        default: 'text',
        description:
          'Native input type. password gets a visibility toggle; others map 1:1 to <input type>.',
      },
    ),
    value: prop(z.string(), {
      default: '',
      description:
        'Current value. Update from wi-value-change/wi-change to keep it controlled.',
    }),
    name: prop(z.string(), {
      description: 'Native name, also included in emitted event detail.',
    }),
    required: prop(z.boolean(), {
      default: false,
      description:
        'Native required; also renders a "*" marker next to the label.',
    }),
    readOnly: prop(z.boolean(), {
      default: false,
      attribute: 'readonly',
      description:
        'Native readonly: the value stays focusable/selectable but cannot be edited. Not the same as disabled. ' +
        'wi-input is not form-associated, so its value is never submitted by an enclosing <form> either way.',
    }),
    disabled: prop(z.boolean(), {
      default: false,
      description:
        'Native disabled. Use readOnly instead when the value should still submit.',
    }),
    shape: prop(z.enum(['rectangle', 'rounded', 'line']), {
      default: 'rounded',
      description: 'Tokenized corner/border style.',
    }),
    size: prop(z.enum(FormSizeEnums), {
      default: 'middle',
      description: 'Tokenized field height.',
    }),
    block: prop(z.boolean(), {
      default: false,
      description: 'Take the full width of the container.',
    }),
    usage: prop(z.enum(CommonUsageEnums), {
      default: 'normal',
      description: 'Semantic intent, tints border/label color.',
    }),
    ...promptProps(),
    prefix: prop(z.union([nonEmptyString(), adornment]), {
      attribute: 'prefix',
      description:
        'Leading adornment: a plain string, or { icon?, content? } for an icon + text.',
    }),
    suffix: prop(z.union([nonEmptyString(), adornment]), {
      attribute: 'suffix',
      description:
        'Trailing adornment: a plain string, or { icon?, content? } for an icon + text.',
    }),
    clearable: prop(z.boolean(), {
      default: false,
      description:
        'Show a clear button (when the value is non-empty) that resets value to "".',
    }),
    maxLength: prop(z.number().check(z.int(), z.minimum(0)), {
      attribute: 'maxlength',
      description: 'Native maxlength.',
    }),
    minLength: prop(z.number().check(z.int(), z.minimum(0)), {
      attribute: 'minlength',
      description: 'Native minlength.',
    }),
    autoComplete: prop(z.string(), {
      default: 'off',
      attribute: 'autocomplete',
      description:
        'Native autocomplete token(s), e.g. "email" or "new-password".',
    }),
  },
  events: {
    'wi-value-change': z.object({
      name: z.optional(z.string()),
      value: z.string(),
    }),
    'wi-change': z.object({
      name: z.optional(z.string()),
      value: z.string(),
    }),
  },
  cssParts: {
    root: 'The wrapping <div>.',
    label: 'The label <label>, associated with the input via for/id.',
    input: 'The native <input>.',
    prefix: 'The prefix adornment <span>.',
    suffix: 'The suffix adornment <span>.',
    clear: 'The clear <button>.',
    visibility: 'The password visibility toggle <button>.',
    prompt: 'The prompt/helper text element.',
  },
  cssVars: {
    '--size': {
      description: 'Shared size custom property consumed by the field height.',
      syntax: '<length>',
      default: 'from size token',
    },
    '--color': {
      description:
        'Field foreground/border color before usage/error/disabled overrides.',
      syntax: '<color>',
      default: 'token',
    },
    '--border-radius': {
      description: 'Shared border radius override.',
      syntax: '<length>',
      default: 'shape token',
    },
  },
  derive(props, report) {
    if (
      typeof props.minLength === 'number' &&
      typeof props.maxLength === 'number' &&
      props.minLength > props.maxLength
    ) {
      report({
        prop: 'minLength',
        received: props.minLength,
        expected: `integer <= maxLength (${props.maxLength})`,
        hint: 'minLength was greater than maxLength; minLength was dropped.',
      });
      return { ...props, minLength: undefined };
    }
    return props;
  },
});

export type WiInputProps = WiPropsInput<typeof wiInputSpec>;
