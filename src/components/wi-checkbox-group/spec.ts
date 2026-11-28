import {
  defineWi,
  nonEmptyString,
  promptProps,
  prop,
  type WiPropsInput,
  z,
} from '#core';
import { wiCheckboxSpec } from '../wi-checkbox/spec';
import { WiGroupPropEnum } from '../wi-group/types';

const optionValue = z.union([z.string(), z.number()]);

const buttonMode = z.strictObject({
  shape: z.optional(z.enum(['rectangle', 'rounded', 'capsule', 'line'])),
});

export const wiCheckboxGroupSpec = defineWi('wi-checkbox-group', {
  description:
    'A multi-choice option set rendered from options, each a wi-checkbox. Use for choosing zero or more ' +
    'values from a known list. Do not use for a single boolean; use wi-checkbox instead.',
  props: {
    label: prop(nonEmptyString(), {
      description: 'Group label, rendered above the options.',
    }),
    name: prop(nonEmptyString(), {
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
        'Marks the group as required for labeling and accessibility; native form validation is not yet implemented.',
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
    layout: prop(z.enum(WiGroupPropEnum.layout), { default: 'flex', description: 'Layout mode.' }),
    columns: prop(z.enum(WiGroupPropEnum.columns), { default: '1', description: 'Number of equal-width grid columns.' }),
    alignItems: prop(z.enum(WiGroupPropEnum.alignItems), { default: 'stretch', attribute: 'align-items', description: 'CSS align-items.' }),
    justifyContent: prop(z.enum(WiGroupPropEnum.justifyContent), { default: 'start', attribute: 'justify-content', description: 'CSS justify-content.' }),
    justifyItems: prop(z.enum(WiGroupPropEnum.justifyItems), { default: 'stretch', attribute: 'justify-items', description: 'Grid item inline-axis alignment.' }),
    fullWidth: prop(z.boolean(), { default: false, attribute: 'full-width', description: 'Set width to 100%.' }),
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
    wrap: prop(z.enum(WiGroupPropEnum.wrap), {
      default: 'nowrap',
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
        'Show a leading select-all checkbox for editable options. Disabled and read-only values retain their selection.',
    }),
    selectAllLabel: prop(z.string(), {
      default: 'Select All',
      description: 'Label for the select-all checkbox.',
    }),
    ...promptProps(),
  },
  events: {
    'wi-value-change': z.object({
      name: z.optional(z.string()),
      value: z.array(optionValue),
    }),
  },
  slots: {
    default:
      'Additional unmanaged content after generated options. Children do not participate in group selection or select-all.',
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
    if (props.whole && props.layout === 'grid') {
      report({ prop: 'layout', received: props.layout, expected: 'flex when whole is enabled', hint: 'whole uses a single unwrapped flex row; grid is ignored.' });
    }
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
