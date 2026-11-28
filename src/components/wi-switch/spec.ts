import {
  defineWi,
  iconPropsSchema,
  nonEmptyString,
  promptProps,
  prop,
  type WiPropsInput,
  z,
} from '#core';
import { CommonUsageEnums, FormSizeEnums } from '#types';

/** Ported size scale: `CommonSizeEnums` without `mini`/`micro`/`macro` (see porting notes). */
export const WI_SWITCH_SIZES = FormSizeEnums;

export const WI_SWITCH_LABEL_POSITIONS = ['start', 'end'] as const;

/** The typed value a switch holds or emits. */
export const wiSwitchValueSchema = z.union([
  z.boolean(),
  z.string(),
  z.number(),
]);

/** One face of the two-option track. `value` falls back to `label`. */
const switchOption = z.strictObject({
  label: z.optional(z.union([z.string(), z.number()])),
  icon: z.optional(z.union([nonEmptyString(), iconPropsSchema])),
  value: z.optional(wiSwitchValueSchema),
});

export const wiSwitchSpec = defineWi('wi-switch', {
  description:
    'A binary toggle backed by a native checkbox with role="switch". ' +
    'Use it for on/off settings that take effect immediately (boolean mode), or for a choice ' +
    'between exactly two labeled options via `options` (two-option mode). ' +
    'Do not use for three or more choices; use wi-radio-group instead. ' +
    'Do not use for "agree" style form confirmation with submission; use wi-checkbox instead.',
  props: {
    label: prop(z.union([nonEmptyString(), z.number()]), {
      description:
        'Text label rendered beside the track (accessible name of the switch). Default slot content overrides it.',
    }),
    labelPosition: prop(z.enum(WI_SWITCH_LABEL_POSITIONS), {
      default: 'start',
      description: 'Render the label before (start) or after (end) the track.',
    }),
    name: prop(nonEmptyString(), {
      description:
        'Name of the hidden native input; also sent in the wi-value-change detail.',
    }),
    value: prop(wiSwitchValueSchema, {
      description:
        'Current value. Boolean mode: truthiness decides the on state; the strings "" and "false" mean off ' +
        '(HTML attribute convention). Two-option mode: the value of the selected option; a value matching ' +
        'neither option shows the off state. Updated by the element when the user toggles it.',
    }),
    options: prop(z.tuple([switchOption, switchOption]), {
      description:
        'Exactly two options [off, on]: { label?, icon?, value? }. Presence enables two-option mode; ' +
        'the emitted value per option is `value ?? label` (falls back to false/true). ' +
        'icon is a Material Symbols code point (e.g. "e88a") or a wi-icon props object.',
    }),
    size: prop(z.enum(WI_SWITCH_SIZES), {
      default: 'middle',
      description: 'Tokenized track height; the track is twice as wide.',
    }),
    usage: prop(z.enum(CommonUsageEnums), {
      default: 'normal',
      description:
        'Semantic intent of the on state. Use danger only for risky toggles.',
    }),
    required: prop(z.boolean(), {
      default: false,
      description:
        'Mark the native input as required and add an asterisk to the label.',
    }),
    readOnly: prop(z.boolean(), {
      default: false,
      attribute: 'readonly',
      description:
        'Block value changes but keep the switch focusable and readable (aria-readonly). ' +
        'Prefer over disabled when the current state should stay visible.',
    }),
    disabled: prop(z.boolean(), {
      default: false,
      description: 'Disable interaction and gray the switch out.',
    }),
    ...promptProps(),
  },
  events: {
    'wi-value-change': z.object({
      name: z.optional(z.string()),
      value: wiSwitchValueSchema,
    }),
  },
  slots: {
    default: 'Label content. When present, overrides the label prop.',
  },
  cssParts: {
    switch: 'The <label> wrapping the input, track and label.',
    input: 'The native checkbox input carrying role="switch".',
    track: 'The sliding track holding the thumb and the option faces.',
    thumb: 'The moving knob inside the track.',
    label: 'The label text wrapper.',
    prompt: 'The prompt message below the switch.',
  },
  cssVars: {
    '--wi-switch-size': {
      description: 'Track height (width is twice this value).',
      syntax: '<length>',
      default: 'size token',
    },
    '--wi-switch-color': {
      description: 'Track color in the on state.',
      syntax: '<color>',
      default: 'usage token',
    },
    '--wi-switch-toggle-color': {
      description: 'Track color in the off state.',
      syntax: '<color>',
      default: '--color-minor',
    },
    '--wi-switch-thumb-color': {
      description: 'Thumb (knob) color.',
      syntax: '<color>',
      default: '--color-whitest',
    },
    '--wi-switch-label-color': {
      description: 'Label text color.',
      syntax: '<color>',
      default: '--color-black',
    },
    '--wi-switch-prompt-color': {
      description: 'Prompt message color.',
      syntax: '<color>',
      default: '--color-minor; danger when error',
    },
  },
  derive(props, report) {
    if (props.options && props.value !== undefined) {
      const [off, on] = props.options;
      const offValue = off.value ?? off.label ?? false;
      const onValue = on.value ?? on.label ?? true;
      if (props.value !== offValue && props.value !== onValue) {
        report({
          prop: 'value',
          received: props.value,
          expected: `${JSON.stringify(offValue)} | ${JSON.stringify(onValue)} (the option values)`,
          hint: 'Value matches neither option; the switch shows the off state.',
        });
      }
    }
    return props;
  },
});

export type WiSwitchProps = WiPropsInput<typeof wiSwitchSpec>;
