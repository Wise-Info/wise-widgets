import { defineWi, prop, type WiPropsInput, z } from '#core';
import { type CommonSizeEnums, CommonUsageEnums } from '#types';
import {
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconPropEnum,
} from '../wi-icon/types';

/** Ported size scale: `CommonSizeEnums` without `mini` (see porting notes). */
export const WI_SWITCH_SIZES = [
  'small',
  'middle',
  'large',
  'extra',
] as const satisfies readonly (typeof CommonSizeEnums)[number][];

export const WI_SWITCH_LABEL_POSITIONS = ['start', 'end'] as const;

/** Prompt levels: the usage enum without `normal`. */
export const WI_SWITCH_PROMPT_LEVELS = [
  'safe',
  'notice',
  'caution',
  'danger',
] as const;

const nonEmpty = () => z.string().check(z.trim(), z.minLength(1));

/** The typed value a switch holds or emits. */
export const wiSwitchValueSchema = z.union([
  z.boolean(),
  z.string(),
  z.number(),
]);

// TODO(S4): replace with the wi-icon spec's props once wi-icon is migrated
// (same shape as wi-button's iconObject).
const iconObject = z.partial(
  z.strictObject({
    type: z.enum(WiIconPropEnum.type),
    icon: z.string(),
    label: z.string(),
    decorative: z.boolean(),
    size: z.union([
      z.enum(WiIconPropEnum.size),
      z
        .number()
        .check(
          z.int(),
          z.minimum(WI_ICON_MIN_SIZE),
          z.maximum(WI_ICON_MAX_SIZE),
        ),
    ]),
    weight: z.union([
      z.enum(WiIconPropEnum.weight),
      z
        .number()
        .check(
          z.int(),
          z.minimum(WI_ICON_MIN_WEIGHT),
          z.maximum(WI_ICON_MAX_WEIGHT),
        ),
    ]),
  }),
);

/** One face of the two-option track. `value` falls back to `label`. */
const switchOption = z.strictObject({
  label: z.optional(z.union([z.string(), z.number()])),
  icon: z.optional(z.union([nonEmpty(), iconObject])),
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
    label: prop(z.union([nonEmpty(), z.number()]), {
      description:
        'Text label rendered beside the track (accessible name of the switch). Default slot content overrides it.',
    }),
    labelPosition: prop(z.enum(WI_SWITCH_LABEL_POSITIONS), {
      default: 'start',
      description: 'Render the label before (start) or after (end) the track.',
    }),
    name: prop(nonEmpty(), {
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
    error: prop(z.boolean(), {
      default: false,
      description:
        'Invalid state: colors the track, label and prompt with the danger color.',
    }),
    prompt: prop(nonEmpty(), {
      description: 'Helper or validation message rendered below the switch.',
    }),
    promptLevel: prop(z.enum(WI_SWITCH_PROMPT_LEVELS), {
      description:
        'Prompt color. Defaults to the danger color when error is set, muted otherwise.',
    }),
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
