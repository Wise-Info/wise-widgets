import { CommonGapEnums } from '#types';

/** Layout-only values shared by the flex, grid and semantic group widgets. */
export const WiLayoutValues = {
  gap: CommonGapEnums,
  direction: ['row', 'row-reverse', 'column', 'column-reverse'] as const,
  justify: ['start', 'end', 'center', 'space-between', 'space-around', 'space-evenly'] as const,
  wrap: ['nowrap', 'wrap', 'wrap-reverse'] as const,
  align: ['start', 'center', 'end', 'stretch', 'baseline'] as const,
  justifyItems: ['start', 'center', 'end', 'stretch'] as const,
  columns: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const,
  layout: ['flex', 'grid'] as const,
} as const;
