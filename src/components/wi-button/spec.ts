import { defineWi, prop, z } from '#core';
import { CommonSizeEnums, CommonUsageEnums, textTransformEnums } from '#types';
import {
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconPropEnum,
} from '../wi-icon/types';

export const WI_BUTTON_TARGETS = [
  '_self',
  '_blank',
  '_parent',
  '_top',
] as const;

const nonEmpty = () => z.string().check(z.trim(), z.minLength(1));

// TODO(S4): replace with the wi-icon spec's props once wi-icon is migrated.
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

export const wiButtonSpec = defineWi('wi-button', {
  description:
    'A native <button> or <a> with Wise Widgets styling. Use for explicit actions and navigation links. ' +
    'Do not use for single selection; use wi-radio-group in button mode instead.',
  props: {
    label: prop(z.string(), {
      default: '',
      description:
        'Primary text label. Required when iconOnly (used as aria-label); becomes the tooltip when slot content is provided.',
    }),
    value: prop(nonEmpty(), {
      description: 'Optional stable value included in wi-button-click detail.',
    }),
    element: prop(z.enum(['button', 'a']), {
      default: 'button',
      description:
        'Render as a native button or anchor. href also forces anchor rendering.',
    }),
    href: prop(nonEmpty(), {
      reflect: true,
      description: 'Anchor href. When provided, wi-button renders an <a>.',
    }),
    target: prop(z.union([z.enum(WI_BUTTON_TARGETS), z.string()]), {
      default: '_self',
      reflect: true,
      description:
        'Anchor target (link mode only). A named browsing context is also allowed.',
    }),
    type: prop(
      z.enum(['text', 'minor', 'major', 'reset', 'button', 'submit']),
      {
        default: 'button',
        description:
          'Visual type; submit/reset also set the native button type. Use major for the primary action.',
      },
    ),
    shape: prop(z.enum(['rectangle', 'rounded', 'capsule', 'line']), {
      default: 'rounded',
      description: 'Tokenized corner shape.',
    }),
    size: prop(z.enum([...CommonSizeEnums, 'micro', 'macro']), {
      default: 'middle',
      description: 'Tokenized size.',
    }),
    state: prop(
      z.enum(['default', 'inactive', 'active', 'running', 'disabled', 'error']),
      {
        default: 'default',
        description:
          'Visual state. running shows a spinner icon; disabled also disables interaction.',
      },
    ),
    usage: prop(z.enum([...CommonUsageEnums, 'muted']), {
      default: 'normal',
      description:
        'Semantic intent. Use danger only for destructive or risky actions.',
    }),
    block: prop(z.boolean(), {
      default: false,
      description: 'Take the full width of the container.',
    }),
    disabled: prop(z.boolean(), {
      default: false,
      description: 'Disable interaction.',
    }),
    autoFocus: prop(z.boolean(), {
      default: false,
      attribute: 'autofocus',
      description: 'Focus the native button on first render.',
    }),
    icon: prop(z.union([nonEmpty(), iconObject]), {
      attribute: 'icon',
      description:
        'Material Symbols code point (e.g. "e88a") or a wi-icon props object.',
    }),
    iconPosition: prop(z.enum(['start', 'end']), {
      default: 'start',
      description: 'Icon placement.',
    }),
    iconOnly: prop(z.boolean(), {
      default: false,
      description: 'Hide the label visually. Requires label for accessibility.',
    }),
    textTransform: prop(z.enum(textTransformEnums), {
      description: 'Text casing transform token.',
    }),
  },
  events: {
    'wi-button-click': z.object({
      label: z.string(),
      value: z.optional(z.string()),
      href: z.optional(z.string()),
    }),
  },
  slots: { default: 'Label content. When present, label becomes the tooltip.' },
  cssParts: { button: 'The native <button> or <a>.' },
  cssVars: {
    '--size': {
      description: 'Shared size custom property consumed by the button height.',
      syntax: '<length>',
      default: 'from size token',
    },
    '--button-color': {
      description: 'Button foreground and outline color.',
      syntax: '<color>',
      default: 'usage/type token',
    },
    '--border-radius': {
      description: 'Shared border radius override.',
      syntax: '<length>',
      default: 'shape token',
    },
  },
  derive(props, report) {
    if (props.iconOnly && !props.label) {
      report({
        prop: 'label',
        received: props.label,
        expected: 'non-empty string when iconOnly is true',
        hint: 'Icon-only buttons need label as their accessible name.',
      });
    }
    return props.state === 'disabled' ? { ...props, disabled: true } : props;
  },
});
