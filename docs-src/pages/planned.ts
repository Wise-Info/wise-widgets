import { type DocPage, PLANNED_COMPONENTS } from './types.js';

/**
 * Sidebar placeholders for components that are not part of the showcase yet.
 *
 * They render a "Planned" notice instead of demos and are greyed out in the
 * sidebar. To promote one to a real page: create `docs-src/pages/<id>.ts`,
 * register it in `docs-src/pages/index.ts` and delete its entry from
 * `PLANNED_COMPONENTS` (docs-src/pages/types.ts). See `docs-src/README.md`.
 */
const SUMMARIES: Record<string, string> = {
  'wi-divider':
    'Visual separator between sections, either horizontal or vertical.',
  'wi-flex':
    'Opinionated flexbox container with tokenized gap, direction, justify, align and wrap props.',
  'wi-grid': 'Grid container with tokenized columns, rows and gap props.',
  'wi-input':
    'Single-line text input with label, prompt, validation and clear affordances.',
  'wi-checkbox':
    'Single native checkbox wrapped in a label, mirroring the wi-radio contract.',
  'wi-checkbox-group':
    'Multi-choice option set driven by items / itemsProps, mirroring wi-radio-group.',
  'wi-switch': 'Boolean on/off switch with label, usage and size tokens.',
};

export const plannedPages: DocPage[] = PLANNED_COMPONENTS.map(
  ({ id, category }): DocPage => ({
    id,
    title: id,
    category,
    status: 'planned',
    summary: SUMMARIES[id] ?? `Planned component: ${id}.`,
    examples: [],
  }),
);
