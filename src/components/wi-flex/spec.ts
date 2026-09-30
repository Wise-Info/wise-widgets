import { defineWi, prop, type WiPropsInput, z } from '#core';
import { WiGroupPropEnum } from '../wi-group/types';

export const WI_FLEX_ALIGN_ITEMS = [
  'start',
  'center',
  'end',
  'stretch',
  'baseline',
] as const;

export const wiFlexSpec = defineWi('wi-flex', {
  description:
    'A slot-based flex container. Use for arranging children with consistent spacing. ' +
    'Do not use for complex grid layouts; use wi-grid instead. ' +
    'Do not use for form field groups with labels and accessibility requirements; use wi-group instead.',
  props: {
    direction: prop(z.enum(WiGroupPropEnum.direction), {
      default: 'row',
      description: 'Flex direction: row or column.',
    }),
    gap: prop(z.enum(WiGroupPropEnum.gap), {
      default: '2',
      description: 'Gap between children, using --gap-N tokens.',
    }),
    align: prop(z.enum(WI_FLEX_ALIGN_ITEMS), {
      default: 'stretch',
      description: 'Align items along the cross axis.',
    }),
    justify: prop(z.enum(WiGroupPropEnum.justify), {
      default: 'start',
      description: 'Justify items along the main axis.',
    }),
    wrap: prop(z.enum(WiGroupPropEnum.wrap), {
      default: 'nowrap',
      description: 'Wrap behavior when items overflow.',
    }),
    inline: prop(z.boolean(), {
      default: false,
      description:
        'Use inline-flex instead of flex so the container behaves as an inline element.',
    }),
    block: prop(z.boolean(), {
      default: false,
      description: 'Take the full width of the parent (width: 100%).',
    }),
  },
  events: {},
  slots: {
    default:
      'Flex children. Any HTML elements or components placed here become flex items.',
  },
  cssParts: { root: 'The flex container element itself (the host).' },
  cssVars: {
    '--wi-flex-gap': {
      description: 'Gap between flex items.',
      syntax: '<length>',
      default: 'from gap token',
    },
    '--wi-flex-direction': {
      description: 'Flex direction override.',
      syntax: 'row | row-reverse | column | column-reverse',
      default: 'from direction prop',
    },
    '--wi-flex-align': {
      description: 'Align-items override.',
      syntax: 'flex-start | center | flex-end | stretch | baseline',
      default: 'from align prop',
    },
    '--wi-flex-justify': {
      description: 'Justify-content override.',
      syntax:
        'flex-start | center | flex-end | space-between | space-around | space-evenly',
      default: 'from justify prop',
    },
  },
  derive(props, _report) {
    return props;
  },
});

export type WiFlexProps = WiPropsInput<typeof wiFlexSpec>;
