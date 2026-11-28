import { defineWi, prop, type WiPropsInput, z } from '#core';
import { WiLayoutValues } from '../layout/types';

export const WI_FLEX_ALIGN_ITEMS = WiLayoutValues.align;

export const wiFlexSpec = defineWi('wi-flex', {
  description:
    'A slot-based flex container. Use for arranging children with consistent spacing. ' +
    'Do not use for complex grid layouts; use wi-grid instead. ' +
    'Do not use for form field groups with labels and accessibility requirements; use wi-group instead.',
  props: {
    direction: prop(z.enum(WiLayoutValues.direction), {
      default: 'row',
      description:
        'Flex direction: row, row-reverse, column or column-reverse.',
    }),
    gap: prop(z.enum(WiLayoutValues.gap), {
      default: '2',
      description: 'Gap between children, using --gap-N tokens.',
    }),
    alignItems: prop(z.enum(WI_FLEX_ALIGN_ITEMS), {
      default: 'stretch',
      description: 'Align items along the cross axis.',
    }),
    justifyContent: prop(z.enum(WiLayoutValues.justify), {
      default: 'start',
      description: 'Justify items along the main axis.',
    }),
    wrap: prop(z.enum(WiLayoutValues.wrap), {
      default: 'nowrap',
      description: 'Wrap behavior when items overflow.',
    }),
    inline: prop(z.boolean(), {
      default: false,
      description:
        'Use inline-flex instead of flex so the container behaves as an inline element.',
    }),
    fullWidth: prop(z.boolean(), {
      default: false,
      description: 'Take the full width of the parent (width: 100%).',
    }),
  },
  events: {},
  slots: {
    default:
      'Flex children. Any HTML elements or components placed here become flex items.',
  },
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
      syntax: 'start | center | end | stretch | baseline',
      default: 'from align-items prop',
    },
    '--wi-flex-justify': {
      description: 'Justify-content override.',
      syntax:
        'start | center | end | space-between | space-around | space-evenly',
      default: 'from justify-content prop',
    },
  },
  derive(props, _report) {
    return props;
  },
});

export type WiFlexProps = WiPropsInput<typeof wiFlexSpec>;
