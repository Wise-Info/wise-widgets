/**
 * Docs page contract.
 *
 * A page is plain data: no Lit, no DOM. `docs-src/app/*` renders it.
 * See `docs-src/README.md` for how to add a page for a new component.
 */

/**
 * Called with the demo container after `html` has been inserted into the DOM.
 *
 * Use it for props that cannot be expressed as HTML attributes — object/array
 * props (`items`, `itemsProps`, `button`, `icon` as `WiIconProps`) and for
 * props declared with `@property({ attribute: false })`.
 */
export type DocExampleSetup = (root: HTMLElement) => void;

/** One runnable, copy-pasteable demo. */
export type DocExample = {
  /** Short heading rendered above the demo box. */
  title: string;
  /** Optional note: what the demo shows, or a gotcha worth knowing. */
  description?: string;
  /**
   * Single source of truth for the example. The same string is rendered live
   * inside the demo box (unsafeHTML) and printed in the "HTML" code tab, so
   * the snippet can never drift from what is on screen.
   *
   * Markup is inserted into the document light DOM, so library token rules
   * (`[size='small'] { --size: ... }`) apply. Layout helpers such as
   * `.docs-row` / `.docs-col` / `.docs-cell` / `.docs-caption` are available.
   */
  html: string;
  /** Optional post-insert hook, see {@link DocExampleSetup}. */
  setup?: DocExampleSetup;
  /**
   * Optional agent-facing payload. When present a second code tab labelled
   * "Agent JSON" is rendered next to "HTML".
   */
  json?: unknown;
};

export type DocPageStatus = 'stable' | 'beta' | 'planned';

/** One sidebar entry / one route (`#/<id>`). */
export type DocPage = {
  /** Route id and hash target: `id: 'wi-button'` renders at `#/wi-button`. */
  id: string;
  /** Sidebar + page heading. Use the tag name for component pages. */
  title: string;
  /** Sidebar group; prefer one of {@link DOC_CATEGORIES}. */
  category: string;
  /** `planned` pages render a placeholder instead of examples. */
  status: DocPageStatus;
  /** One or two sentences: what the component is for, when to use it. */
  summary: string;
  /** 5–10 demos for a component page; empty for `planned` pages. */
  examples: DocExample[];
};

/** Sidebar groups, in display order. */
export const DOC_CATEGORIES = [
  'Foundations',
  'Layout',
  'General',
  'Data Input',
  'Data Display',
  'Feedback',
] as const;

export type DocCategory = (typeof DOC_CATEGORIES)[number];

/** Planned (not yet implemented) components that still get a sidebar entry. */
export const PLANNED_COMPONENTS = [
  { id: 'wi-divider', category: 'Layout' },
  { id: 'wi-flex', category: 'Layout' },
  { id: 'wi-grid', category: 'Layout' },
  { id: 'wi-input', category: 'Data Input' },
  { id: 'wi-checkbox', category: 'Data Input' },
  { id: 'wi-checkbox-group', category: 'Data Input' },
  { id: 'wi-switch', category: 'Data Input' },
] as const satisfies readonly { id: string; category: DocCategory }[];
