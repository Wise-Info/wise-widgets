import { defineWi, prop, type WiPropsInput, z } from '#core';
import { CommonGapEnums, CommonUsageEnums } from '#types';

export const WI_DIVIDER_DIRECTIONS = ['horizontal', 'vertical'] as const;
export const WI_DIVIDER_LABEL_POSITIONS = ['start', 'center', 'end'] as const;
export const WI_DIVIDER_LINE_STYLES = ['solid', 'dashed', 'dotted'] as const;
export const WI_DIVIDER_THICKNESSES = ['thin', 'bold', 'heavy'] as const;
/** Numeric gap token scale, shared with wi-group/wi-flex (`--gap-N`). */
export const WI_DIVIDER_SPACINGS = CommonGapEnums;

export const wiDividerSpec = defineWi('wi-divider', {
  description:
    'A visual separator line with an optional label. Use to divide content sections or items. ' +
    'For a flex-based spacing container, use wi-flex or wi-group instead.',
  props: {
    direction: prop(z.enum(WI_DIVIDER_DIRECTIONS), {
      default: 'horizontal',
      description:
        'Orientation of the divider. vertical works inline inside a flex row; horizontal stacks as a block.',
    }),
    label: prop(z.string(), {
      default: '',
      description:
        'Optional text displayed on the line. Leave empty for a plain divider without text.',
    }),
    labelPosition: prop(z.enum(WI_DIVIDER_LABEL_POSITIONS), {
      default: 'center',
      description:
        'Position of the label text relative to the line. Only meaningful when label is non-empty.',
    }),
    lineStyle: prop(z.enum(WI_DIVIDER_LINE_STYLES), {
      default: 'solid',
      description: 'Stroke style of the divider line.',
    }),
    thickness: prop(z.enum(WI_DIVIDER_THICKNESSES), {
      default: 'thin',
      description: 'Line thickness from the global border width tokens.',
    }),
    spacing: prop(z.enum(WI_DIVIDER_SPACINGS), {
      default: '2',
      description: 'Margin around the divider line, using --gap-N tokens.',
    }),
    usage: prop(z.enum(CommonUsageEnums), {
      default: 'normal',
      description: 'Semantic intent. Tints the line color.',
    }),
  },
  events: {},
  cssParts: { root: 'The inner separator element.' },
  cssVars: {
    '--divider-width': {
      description: 'Override the line thickness selected by the thickness prop.',
      syntax: '<length>',
      default: 'global border width token',
    },
    '--wi-divider-color': {
      description: 'Line color.',
      syntax: '<color>',
      default: 'usage token',
    },
    '--wi-divider-spacing': {
      description: 'Margin around the line, from spacing prop.',
      syntax: '<length>',
      default: 'from spacing token',
    },
    '--wi-divider-label-color': {
      description: 'Label text color.',
      syntax: '<color>',
      default: 'color-minor',
    },
  },
});

export type WiDividerProps = WiPropsInput<typeof wiDividerSpec>;
