import { defineWi, prop, type WiPropsInput, z } from '#core';

export const wiKeyValueSpec = defineWi('wi-key-value', {
  description: 'Displays a single name and its associated value.',
  props: {
    label: prop(z.string(), {
      default: '',
      description: 'Visible name for the value. Supply a meaningful label.',
    }),
    value: prop(z.nullable(z.union([z.string(), z.number()])), {
      attribute: 'value',
      description:
        'Text or a finite number. HTML attributes remain strings. Missing, null, and empty values display an em dash.',
    }),
    direction: prop(z.enum(['vertical', 'horizontal']), {
      default: 'vertical',
      description: 'Layout direction for the label and value.',
    }),
  },
  slots: {
    default: 'Rich value content. Overrides the value property.',
  },
});

export type WiKeyValueProps = WiPropsInput<typeof wiKeyValueSpec>;
