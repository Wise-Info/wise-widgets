import {
  defineWi,
  iconPropsSchema,
  nonEmptyString,
  prop,
  type WiPropsInput,
  z,
} from '#core';
import { CommonUsageEnums, FormSizeEnums } from '#types';

/** rs-fe-common's Checkbox drops `micro`/`mini` from the common size scale. */
export const WI_CHECKBOX_SIZES = FormSizeEnums;
export const WI_CHECKBOX_ICON_POSITIONS = ['start', 'end'] as const;

export const wiCheckboxSpec = defineWi('wi-checkbox', {
  description:
    'A single native <input type="checkbox"> with Wise Widgets styling. Use for a standalone boolean choice, ' +
    'or as one option inside wi-checkbox-group. Do not use for single-choice selection; use wi-radio-group instead.',
  props: {
    label: prop(z.string(), {
      default: '',
      description:
        'Visible label. Rendering priority is: default slot content, then label, then value.',
    }),
    value: prop(z.union([nonEmptyString(), z.number()]), {
      description:
        'Stable option identity, used by wi-checkbox-group and included in wi-value-change detail. Falls back to label when absent.',
    }),
    name: prop(nonEmptyString(), {
      description: 'Form field name. Shared across a wi-checkbox-group.',
    }),
    checked: prop(z.boolean(), {
      default: false,
      description: 'Checked state.',
    }),
    indeterminate: prop(z.boolean(), {
      default: false,
      description:
        'Visual indeterminate state. Applied as a DOM property on the native input in updated() ' +
        '(checkboxes have no HTML "indeterminate" attribute); does not change checked.',
    }),
    required: prop(z.boolean(), {
      default: false,
      description: 'Marks the native input required.',
    }),
    readOnly: prop(z.boolean(), {
      default: false,
      attribute: 'readonly',
      description:
        'Blocks changes while keeping the control focusable. Sets aria-readonly (checkboxes have no native readonly).',
    }),
    disabled: prop(z.boolean(), {
      default: false,
      description: 'Disable interaction.',
    }),
    size: prop(z.enum(WI_CHECKBOX_SIZES), {
      default: 'middle',
      description: 'Tokenized size.',
    }),
    usage: prop(z.enum(CommonUsageEnums), {
      default: 'normal',
      description: 'Semantic intent for the checked/indeterminate color.',
    }),
    icon: prop(z.union([nonEmptyString(), iconPropsSchema]), {
      attribute: 'icon',
      description:
        'Material Symbols code point (e.g. "e88a") or a wi-icon props object, shown next to the label.',
    }),
    iconPosition: prop(z.enum(WI_CHECKBOX_ICON_POSITIONS), {
      default: 'start',
      description: 'Icon placement.',
    }),
    iconOnly: prop(z.boolean(), {
      default: false,
      description: 'Hide the label visually. Requires label for accessibility.',
    }),
  },
  events: {
    'wi-value-change': z.object({
      name: z.optional(z.string()),
      value: z.optional(z.union([z.string(), z.number()])),
      checked: z.boolean(),
    }),
  },
  slots: {
    default:
      'Label content. Takes priority over label; falls back to label, then value, when empty.',
  },
  cssParts: {
    checkbox: 'The <label> wrapping the whole control.',
    input: 'The native checkbox input.',
    control: 'The visual control wrapper (symbol + icon + label).',
    symbol: 'The square box.',
    label: 'The label text wrapper.',
  },
  cssVars: {
    '--size': {
      description:
        'Shared size custom property consumed by the control height.',
      syntax: '<length>',
      default: 'from size token',
    },
    '--color': {
      description: 'Unchecked control color.',
      syntax: '<color>',
      default: 'token',
    },
    '--toggle-color': {
      description: 'Checked/indeterminate control color.',
      syntax: '<color>',
      default: 'usage token',
    },
  },
  derive(props, report) {
    if (props.iconOnly && !props.label) {
      report({
        prop: 'label',
        received: props.label,
        expected: 'non-empty string when iconOnly is true',
        hint: 'Icon-only checkboxes need label as their accessible name.',
      });
    }
    return props;
  },
});

export type WiCheckboxProps = WiPropsInput<typeof wiCheckboxSpec>;
