/**
 * Page registry — the single place the docs shell learns about pages.
 *
 * Add a page: create `docs-src/pages/<id>.ts` exporting a `DocPage`, import it
 * here and push it into `docPages`. Order inside a category = order in the
 * sidebar. See `docs-src/README.md`.
 */
import { agentEvalPage } from './agent-eval.js';
import { colorsPage } from './colors.js';
import { plannedPages } from './planned.js';
import { DOC_CATEGORIES, type DocCategory, type DocPage } from './types.js';
import { wiButtonPage } from './wi-button.js';
import { wiButtonGroupPage } from './wi-button-group.js';
import { wiCardPage } from './wi-card.js';
import { wiCheckboxGroupPage } from './wi-checkbox-group.js';
import { wiCheckboxPage } from './wi-checkbox.js';
import { wiCodePage } from './wi-code.js';
import { wiDividerPage } from './wi-divider.js';
import { wiFlexPage } from './wi-flex.js';
import { wiGridPage } from './wi-grid.js';
import { wiGroupPage } from './wi-group.js';
import { wiIconPage } from './wi-icon.js';
import { wiInputPage } from './wi-input.js';
import { wiKeyValuePage } from './wi-key-value.js';
import { wiRadioPage } from './wi-radio.js';
import { wiRadioGroupPage } from './wi-radio-group.js';
import { wiSwitchPage } from './wi-switch.js';
import { themingPage } from './theming.js';

export * from './types.js';
export { plannedPages };

/** Route used when the URL has no hash. */
export const DEFAULT_ROUTE = 'colors';

/** Pages with real content, in sidebar order. */
export const docPages: DocPage[] = [
  colorsPage,
  agentEvalPage,
  themingPage,
  wiDividerPage,
  wiFlexPage,
  wiGridPage,
  wiGroupPage,
  wiButtonPage,
  wiButtonGroupPage,
  wiIconPage,
  wiRadioPage,
  wiRadioGroupPage,
  wiCheckboxPage,
  wiCheckboxGroupPage,
  wiInputPage,
  wiSwitchPage,
  wiCodePage,
  wiCardPage,
  wiKeyValuePage,
];

function sortByCategory(list: DocPage[]): DocPage[] {
  const categories = DOC_CATEGORIES as readonly string[];
  const grouped = categories.flatMap((category) =>
    list.filter((page) => page.category === category),
  );
  const ungrouped = list.filter((page) => !categories.includes(page.category));
  return [...grouped, ...ungrouped];
}

/** Every route the shell knows about, in sidebar order. */
export const pages: DocPage[] = sortByCategory([...docPages, ...plannedPages]);

/** Pages the prev/next pager walks (placeholders are skipped). */
export const navigablePages: DocPage[] = pages.filter(
  (page) => page.status !== 'planned',
);

export type DocNavGroup = { category: string; pages: DocPage[] };

/** Sidebar groups, including empty categories so the structure stays visible. */
export function pagesByCategory(): DocNavGroup[] {
  const groups: DocNavGroup[] = DOC_CATEGORIES.map((category: DocCategory) => ({
    category,
    pages: pages.filter((page) => page.category === category),
  }));

  const known = new Set<string>(DOC_CATEGORIES);
  for (const page of pages) {
    if (known.has(page.category)) continue;
    known.add(page.category);
    groups.push({
      category: page.category,
      pages: pages.filter((other) => other.category === page.category),
    });
  }

  return groups;
}

export function findPage(id: string): DocPage | undefined {
  return pages.find((page) => page.id === id);
}

export function findPageIndex(id: string): number {
  return pages.findIndex((page) => page.id === id);
}
