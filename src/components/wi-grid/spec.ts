import { defineWi, prop, type WiPropsInput, z } from '#core';
import { WiLayoutValues } from '../layout/types';

export const wiGridSpec = defineWi('wi-grid', {
  description: 'A slot-based grid container for arranging children.',
  props: {
    columns: prop(z.enum(WiLayoutValues.columns), {
      default: '1',
      description: 'Number of equal-width columns, from 1 to 12.',
    }),
    gap: prop(z.enum(WiLayoutValues.gap), {
      default: '2',
      description: 'Spacing token between grid items.',
    }),
    inline: prop(z.boolean(), { default: false, description: 'Use inline-grid.' }),
    fullWidth: prop(z.boolean(), { default: false, description: 'Set width to 100%.' }),
    alignItems: prop(z.enum(WiLayoutValues.align), { default: 'stretch', description: 'Align grid items on the block axis.' }),
    justifyContent: prop(z.enum(WiLayoutValues.justify), { default: 'start', description: 'Distribute grid tracks on the inline axis.' }),
    justifyItems: prop(z.enum(WiLayoutValues.justifyItems), { default: 'stretch', description: 'Align each grid item on the inline axis.' }),
  },
  slots: { default: 'Grid children.' },
  events: {},
  cssVars: {
    '--wi-grid-gap': { description: 'Gap between grid items.', syntax: '<length>', default: 'from gap token' },
  },
  derive(props, _report) { return props; },
});

export type WiGridProps = WiPropsInput<typeof wiGridSpec>;
