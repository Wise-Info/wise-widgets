import { defineWi, prop, type WiPropsInput, z } from '#core';
import { wiCheckboxSpec } from '../wi-checkbox/spec';
import { WiGroupPropEnum } from '../wi-group/types';

const nonEmpty = () => z.string().check(z.trim(), z.minLength(1));

export const WI_CHECKBOX_GROUP_PROMPT_LEVELS = [
  'safe',
  'notice',
  'caution',
  'danger',
] as const;

const optionValue = z.union([z.string(), z.number()]);

const buttonMode = z.strictObject({
  shape: z.optional(z.enum(['rectangle', 'rounded', 'capsule', 'line'])),
});

export const wiCheckboxGroupSpec = defineWi('wi-checkbox-group', {
  description:
    'A multi-choice option set rendered from options, each a wi-checkbox. Use for choosing zero or more ' +
    'values from a known list. Do not use for a single boolean; use wi-checkbox instead.',
  props: {
    label: prop(nonEmpty(), {
      description: 'Group label, rendered above the options.',
    }),
    name: prop(nonEmpty(), {
      description:
        'Form field name shared by every option. Auto-generated per instance when absent.',
    }),
    value: prop(z.array(optionValue), {
      default: [],
      description:
        'Selected option identities (option.value, falling back to option.label).',
    }),
    options: prop(z.array(wiCheckboxSpec.embed()), {
      default: [],
      description:
        'Checkbox options to render. Each option identity is value, falling back to label.',
    }),
    optionsProps: prop(wiCheckboxSpec.embed(), {
      default: {},
      description:
        "Shared props merged into every option before that option's own props, and before the group-level required/readOnly/disabled cascade.",
    }),
    required: prop(z.boolean(), {
      default: false,
      description:
        'Marks every option required and shows the required indicator on the label.',
    }),
    readOnly: prop(z.boolean(), {
      default: false,
      attribute: 'readonly',
      description:
        "Blocks changes on every option (OR-ed with each option's own readOnly).",
    }),
    disabled: prop(z.boolean(), {
      default: false,
      description:
        "Disables every option (OR-ed with each option's own disabled).",
    }),
    inline: prop(z.boolean(), {
      default: false,
      description: 'Render the group inline instead of as a block.',
    }),
    gap: prop(z.enum(WiGroupPropEnum.gap), {
      default: '2',
      description: 'Gap token between options.',
    }),
    direction: prop(z.enum(WiGroupPropEnum.direction), {
      default: 'row',
      description: 'Layout direction.',
    }),
    justify: prop(z.enum(WiGroupPropEnum.justify), {
      default: 'start',
      description: 'Justify content along the main axis.',
    }),
    wrap: prop(z.enum(WiGroupPropEnum.wrap), {
      default: 'wrap',
      description: 'Wrap behaviour.',
    }),
    button: prop(z.union([z.boolean(), buttonMode]), {
      default: false,
      description:
        'Render options as segmented wi-button toggles instead of checkboxes.',
    }),
    whole: prop(z.boolean(), {
      default: false,
      description:
        'Fuse button-mode options into one segmented control (forces gap to 0).',
    }),
    selectAll: prop(z.boolean(), {
      default: false,
      description:
        'Show a leading "select all" checkbox. Checking it selects every non-disabled option; ' +
        'unchecking it clears the value.',
    }),
    selectAllLabel: prop(z.string(), {
      default: 'Select All',
      description: 'Label for the select-all checkbox.',
    }),
    error: prop(z.boolean(), {
      default: false,
      description: 'Error styling for the group and its prompt.',
    }),
    prompt: prop(nonEmpty(), {
      description: 'Helper/error text rendered below the options.',
    }),
    promptLevel: prop(z.enum(WI_CHECKBOX_GROUP_PROMPT_LEVELS), {
      description:
        'Prompt color. Defaults to danger when error is set, notice otherwise.',
    }),
  },
  events: {
    'wi-value-change': z.object({
      name: z.optional(z.string()),
      value: z.array(optionValue),
    }),
  },
  slots: {
    default:
      'Option content. Overrides the generated options list; the group still renders select-all when enabled.',
  },
  cssParts: {
    group: 'The wi-group wrapper.',
    checkbox: 'Each rendered wi-checkbox option.',
    button: 'Each rendered wi-button option (button mode).',
    'select-all': 'The select-all wi-checkbox.',
    prompt: 'The helper/error text.',
  },
  cssVars: {
    '--gap': {
      description: 'Gap between options, forwarded to wi-group.',
      syntax: '<length>',
      default: 'from gap token',
    },
  },
  derive(props, report) {
    if (props.options.length === 0) {
      report({
        prop: 'options',
        received: props.options,
        expected: 'a non-empty array of checkbox options',
        hint: 'wi-checkbox-group renders nothing without options.',
      });
    }

    const identityOf = (option: (typeof props.options)[number]) =>
      option.value ?? option.label;

    const seen = new Set<string | number>();
    const duplicates = new Set<string | number>();
    for (const option of props.options) {
      const id = identityOf(option);
      if (id === undefined) continue;
      if (seen.has(id)) duplicates.add(id);
      seen.add(id);
    }
    if (duplicates.size) {
      report({
        prop: 'options',
        received: [...duplicates],
        expected: 'a unique value (or label) per option',
        hint: `Duplicate option value(s): ${[...duplicates].join(', ')}. Selection may behave unpredictably.`,
      });
    }

    const unknown = props.value.filter((v) => !seen.has(v));
    if (unknown.length) {
      report({
        prop: 'value',
        received: unknown,
        expected: 'values present in options',
        hint: `Unknown value(s) not present in options: ${unknown.join(', ')}. Kept as-is; nothing will render checked for them.`,
      });
    }

    return props;
  },
});

export type WiCheckboxGroupProps = WiPropsInput<typeof wiCheckboxGroupSpec>;
