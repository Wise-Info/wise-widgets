# docs-src — component showcase

Source of the docs site: `npm run dev` → <http://localhost:4000> (Vite root is
`docs-src/`). Everything here is docs-only. From the library it imports just the
entry point (`@wise-widgets`), its styles (`@wise-widgets/styles`) and the
pre-existing `guides/colors` demo element.

Pages are **plain data**; the shell in `app/` renders them. Adding a component
page never requires touching the shell.

## Layout

| Path                     | What it is                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `index.html`, `index.ts` | Vite entry. `index.ts` imports styles + the library, then mounts `<docs-app>` into `#app`. |
| `app/docs-app.ts`        | Shell: hash routing (`#/wi-button`), document title, scroll/focus reset, 404 view.         |
| `app/docs-nav.ts`        | Sidebar (categories + links + planned entries) and the narrow-screen `<select>`.           |
| `app/docs-page-view.ts`  | Page header, status badge, summary, examples, prev/next pager.                             |
| `app/docs-example.ts`    | One example: live demo + code tabs + copy button + event log. Also exports `dedent()`.     |
| `app/wi-events.ts`       | The `wi-*` event names the log listens for, and detail formatting.                         |
| `pages/types.ts`         | `DocPage` / `DocExample` types, `DOC_CATEGORIES`, `PLANNED_COMPONENTS`.                    |
| `pages/planned.ts`       | Greyed sidebar placeholders generated from `PLANNED_COMPONENTS`.                           |
| `pages/index.ts`         | Registry: `pages`, `findPage`, `pagesByCategory`, `DEFAULT_ROUTE`.                         |
| `pages/<id>.ts`          | One file per page, exporting a `DocPage`.                                                  |
| `styles/index.scss`      | All shell CSS (global, every class prefixed `docs-`).                                      |

## Add a page for a new component

**1.** Create `docs-src/pages/wi-switch.ts`:

```ts
import type { DocPage } from './types.js';

// Typed handles without importing library internals: the library declares
// these tags on HTMLElementTagNameMap globally.
type Switch = HTMLElementTagNameMap['wi-switch'];

export const wiSwitchPage: DocPage = {
  id: 'wi-switch', // route: #/wi-switch
  title: 'wi-switch',
  category: 'Data Input', // prefer one of DOC_CATEGORIES
  status: 'stable', // 'stable' | 'beta' | 'planned'
  summary: 'One or two sentences: what it is for, when to reach for it.',
  examples: [
    {
      title: 'Checked and unchecked',
      // Descriptions are rendered with unsafeHTML, so inline tags are fine.
      description: 'Toggle it: the group logs <code>wi-value-change</code> below the demo.',
      // `html` is the single source of truth: it is rendered live AND printed
      // in the HTML code tab. Indentation is stripped by `dedent()`.
      html: `
        <div class="docs-row">
          <wi-switch id="plain" label="Notifications"></wi-switch>
          <wi-switch label="Disabled" checked disabled></wi-switch>
        </div>
      `,
      // Only for props that cannot be attributes (objects/arrays, or props
      // declared with `attribute: false`). Runs after insertion.
      setup(root) {
        const el = root.querySelector<Switch>('#plain');
        if (el) el.checked = true;
      },
      // Optional: adds a second code tab labelled "Agent JSON".
      json: { component: 'wi-switch', label: 'Notifications', checked: true },
    },
  ],
};

export default wiSwitchPage;
```

**2.** Register it in `pages/index.ts`: import the page and add it to `docPages`
(position = sidebar order inside its category). Nothing else to wire up — the
sidebar, the `<select>`, routing, the pager and the title all read the registry.

**3.** If the component was a placeholder, delete its entry from
`PLANNED_COMPONENTS` in `pages/types.ts` (and its summary in `pages/planned.ts`).

**4.** Verify (see below) and look at the page in the browser.

Aim for **5–10 examples per component**, derived from that component's
`src/components/<name>/README.md`: default usage, every prop/size/variant,
disabled/read-only states, events, property-only API, and (where interesting)
what invalid input falls back to.

## Rules that keep examples honest

- **Never write a snippet twice.** What is in `html` is what runs and what is
  printed. Do not use `${...}` inside `html` — interpolated values would appear
  in the live demo but not in the printed snippet (and vice versa). Put values
  that need to stay in sync in the `json` payload instead.
- **Attributes in `html`, everything else in `setup`.** Property-only props
  (`items`, `itemsProps`, `button`, object `icon`, `wi-radio`'s `label`/`value`,
  `wi-radio-group`'s `value`) do not work as attributes; assign them in `setup`
  and add a matching `json` payload so agents can see the data shape.
- Give demo elements an `id` when `setup` needs to find them, and query with an
  explicit type parameter (`root.querySelector<Switch>('#plain')`) so property
  assignments type-check.
- **Light DOM is a requirement, not a style choice.** Every docs element
  overrides `createRenderRoot()` to return `this`, because library token rules
  are document-level (`:where([size='small']) { --size: var(--size-small) }` in
  `src/styles/sizes.scss`) and document stylesheets never match inside a shadow
  tree. Demos rendered in shadow DOM would silently lose size tokens.
- Shell CSS lives in `styles/index.scss` and every class is `docs-`-prefixed.
  Use the library tokens (`var(--color-*)`, `var(--size-*)`, `var(--font-*)`) or
  the local `--docs-*` tokens; do not hardcode colors.
- Layout helpers usable inside `html`: `.docs-row` (`--tight`, `--wide`),
  `.docs-col` (`--stretch`), `.docs-cell`, `.docs-caption`, `.docs-swatch`,
  `.docs-full`.
- **New events:** the log only listens to the names in `app/wi-events.ts`. When a
  component emits something new, add its type string there (it is a curated list
  so unrelated DOM events stay out of the log).
- Link between pages with hashes (`#/wi-radio-group`) rather than prose alone.

## Planned placeholders

`PLANNED_COMPONENTS` (in `pages/types.ts`) drives greyed, non-clickable sidebar
entries plus a routable placeholder page that renders the "planned" notice and
no examples. Components can exist in `src/` and still be listed here — promoting
one means writing its page and removing the entry (step 3 above).

## Verify

```sh
npx tsc --noEmit -p tsconfig.json            # docs-src is part of tsconfig include
npx vite build --config vite.config.docs.ts --outDir /tmp/docs-build-check --emptyOutDir
npm run dev                                  # http://localhost:4000
```

Type errors must be zero. Build output goes to `../docs` by default — use a
scratch `--outDir` when you only want to check that it compiles.

Check a page at **1280px** (sidebar visible) and **390px** (sidebar collapses to
a `<select>`): no horizontal overflow, demos visibly different per size/variant,
event log populating when you interact with a demo.

## Framework example sources

Examples may supply `sources: { html, react, vue }` to add copyable usage
snippets. Only provide a framework tab after verifying it uses the published
package exports and reproduces the live demo, including any `setup` behavior.
The HTML source may include a module script; package and CSS imports in that
script require a bundler. React and Vue examples use the custom elements
directly. Configure Vue's compiler `isCustomElement` for the `wi-` prefix.

HTML + Store is planned but deferred until the store integration exists. Agent
JSON is a separate data example and is not an HTML + Store implementation.
