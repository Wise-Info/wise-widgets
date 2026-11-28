# Component spec: single source of truth (S2 spike)

Status: done for `wi-button` (2026-09-29). Code: `src/core/` (`#core`), `src/components/wi-button/spec.ts`.

## 1. API

```ts
import { defineWi, prop, z, WiElement, type WiPropsInput, type WiPropsResolved } from '#core';

export const wiXSpec = defineWi('wi-x', {
  description: 'What it is. When to use. When NOT to use (and what instead).',
  props: {                                  // key -> zod/mini schema, wrapped by prop()
    label: prop(z.string(), { default: '', description: '...' }),
    tone:  prop(z.enum(['plain', 'loud']), { default: 'plain', description: '...' }),
    href:  prop(z.string().check(z.trim(), z.minLength(1)), { reflect: true }),
    items: prop(z.array(itemSchema), { default: [] }),          // attribute:false automatically
    autoFocus: prop(z.boolean(), { default: false, attribute: 'autofocus' }),
  },
  events:   { 'wi-x-change': z.object({ value: z.string() }) },   // detail schemas
  slots:    { default: '...' },
  cssParts: { root: '...' },
  cssVars:  { '--x-color': { description: '...', syntax: '<color>', default: 'token' } },
  derive(props, report) { /* optional cross-prop rules, pure; return props */ return props; },
});
```

`prop(schema, options)`: `default` → `z._default`; `required: true` → as-is; else `z.optional`. `description` → zod
`globalRegistry` (into JSON Schema); `attribute`/`reflect`/`required` → private `wiPropMeta` registry (never in JSON Schema).

Derived from the spec (nothing below is hand-written):

| Artifact | How |
| --- | --- |
| Input type (all optional) | `WiPropsInput<typeof wiXSpec>` |
| Resolved type | `WiPropsResolved<typeof wiXSpec>` (defaulted keys non-undefined) |
| Event detail type | `WiEventDetail<typeof wiXSpec, 'wi-x-change'>` |
| Normalizer | `spec.normalize(input, { warn })` → resolved props; `spec.resolve(input)` → `{ props, issues }` |
| JSON Schema | `spec.jsonSchema()`: draft 2020-12, `io:'input'`, `additionalProperties:false`, title/description/defaults |
| Enum options / defaults | `spec.enums.tone` (typed tuple), `spec.defaults` |
| Lit properties | `spec.properties` (used by `WiElement`) |
| Per-prop info | `spec.info(key)` → `{attribute, reflect, kind, description, default, options, type}` |
| Embeddable props | `spec.embed()` → partial strict object, **defaults removed** (for `items`/`itemsProps`) |
| Storybook argTypes | `argTypesFromSpec(spec, overrides?)` in `#stories/utils` |

**Normalize rules (fail-closed per prop):** `undefined`/`null` → default (or undefined), no issue ·
valid → kept · string coercion retried on failure (`'true'`/`''` → true, `'false'` → false, numeric
string → number) · blank string → treated as absent, no issue · otherwise → default (or undefined)
+ issue. Unknown keys and non-object input also produce issues. Issue shape:
`{ component, prop, path?, received, expected, hint }`, e.g.
`{prop:'size', received:'Large', expected:'"mini" | … | "macro"', hint:'Did you mean "large"? Using default "middle".'}`.

**Lit rules:** attribute = kebab-case of key; `false` for object/array/union-with-object (override with
`attribute: 'name'`). reflect = true for enum/boolean (override with `reflect`). Booleans use a converter
where `attr="false"` → false and a default-true boolean reflects `false` as `="false"`. Numbers use `type: Number`.

**`WiElement(spec)`** returns a LitElement subclass: `static properties` from the spec, instance fields
initialized to defaults (so enum/boolean defaults reflect to host attributes for `:host([...])` CSS),
typed fields (`el.label: string | undefined`), `this.props` (normalized, memoized until a field changes),
`this.emit(name, detail)` (typed, bubbles+composed), and issues logged once per instance in `willUpdate`.

## 2. wi-button before / after (lines)

| File | Before | After |
| --- | --- | --- |
| types.ts / schema.ts / normalize.ts | 82 + 75 + 98 | deleted |
| spec.ts | – | 174 (biome-formatted; ~110 unwrapped) |
| wi-button.ts | 223 | 132 (no `@property`, no props re-assembly, no second normalize) |
| compat.ts (legacy names, thin) | – | 48 |
| stories argTypes block | ~180 | 1 (`argTypesFromSpec(wiButtonSpec)`) |
| **Hand-maintained prop info** | **7 places** | **1 place** (spec.ts); README props table still manual until S3 |
| shared `src/core` (one-time) | – | ≈ 860 incl. comments (spec 415, introspect 160, normalize 145, element 130) |

## 3. Decisions and tradeoffs

- **zod/mini, not full zod.** Toy spec, rollup+minify: full zod ≈ 30.5 KB gz, zod/mini ≈ 15.9 KB gz.
  Real wi-button: zod/mini share is 18.2 KB gz (67 KB raw), of which ~8.9 KB gz is `toJSONSchema`.
  mini's DX cost (`z._default`, `.check(...)`, no `.describe()`) is hidden by `prop()`, and there is only
  one import path (`z` from `#core`), so specs can't mix flavors by accident. Core only uses
  `zod/v4/core` internals, so switching to full zod later is a small change.
- **Bundle impact (measured):** `dist/wise-widgets.js` 95,962 B / 21.1 KB gz → 166,125 B / 40.5 KB gz
  (+19.3 KB gz, one-time: shared by all components). Standalone wi-button (lit external):
  26.0 KB / 6.6 KB gz → 94.6 KB / 25.3 KB gz. `src/core` itself ≈ 4.4 KB gz.
- **Typing:** mixin returns `Pick<typeof WiElementBase, …> & { new(): WiElementBase<S> & WiPropFields<S> }`.
  Works with `@customElement`, `static override styles`, and protected overrides. Tradeoff: field types are
  the *input* types (`string | undefined`), so code should read `this.props.x`. `AnyWiSpec = WiSpec<any, any>`
  because the spec type is invariant in its prop shape.
- **Static analyzers can't see spec props** (no `@property` decorators): lit-analyzer and the CEM analyzer
  will not list them. lit-analyzer errors in button-related files went 19 → 7 (all pre-existing, in
  group/radio files). S3's generator should emit `custom-elements.json` from specs.
- **Behavior changes (intentional):** element now warns (once per instance) on invalid props; icon objects
  are validated (invalid nested field → icon dropped, issue has `path: ['icon','size']`);
  `icon-position` now reflects; `target` defaults to `_self` on the field.
- **Compat shims** keep `WiButtonProps`, `WiButtonPropEnum`, `WiButtonDefaults`, `normalizeWiButtonProps`,
  `wiButtonSchema` (without `$schema`, for embedding) and the `WiButton*` literal types. New components
  should NOT add compat files.

## 4. Recipe: writing a new component spec (follow exactly)

1. **Files** in `src/components/wi-x/`: `spec.ts`, `wi-x.ts`, `wi-x.scss`, `index.ts`, `README.md` (no types/schema/normalize.ts).
2. **`spec.ts`**: `import { defineWi, prop, z, type WiPropsInput } from '#core';` Never import `'zod'`.
   Write `export const wiXSpec = defineWi('wi-x', {...})` and at the bottom
   `export type WiXProps = WiPropsInput<typeof wiXSpec>;`
3. **Every prop is `prop(schema, { default?, description, attribute?, reflect?, required? })`.** Pick the schema:

   | Need | Schema |
   | --- | --- |
   | text | `z.string()` + `default: ''` |
   | optional non-empty text | `z.string().check(z.trim(), z.minLength(1))`, no default |
   | token | `z.enum(['a', 'b'])` + default; shared tokens: `z.enum([...CommonSizeEnums, 'micro'])` (no duplicates) |
   | flag | `z.boolean()` + `default: false` |
   | integer range | `z.number().check(z.int(), z.minimum(0), z.maximum(10))` |
   | token or number | `z.union([z.enum([...]), z.number().check(z.int())])` |
   | fixed object | `z.strictObject({ a: z.string(), b: z.optional(z.boolean()) })` |
   | list | `z.array(itemSchema)` + `default: []` |
   | another component's props | `wiOtherSpec.embed()` (never re-type them by hand) |

   No `.default()`/`.describe()`/`.optional()` methods (absent in zod/mini). `description` is for agents: effect +
   when to use + constraints. Set `attribute`/`reflect` only to keep an existing HTML API (`attribute: 'autofocus'`).
4. Put cross-prop rules in `derive(props, report)`; return a new object, call
   `report({ prop, received, expected, hint })` for problems. Keep it pure.
5. Declare `events` (detail schemas), `slots`, `cssParts`, `cssVars` in the spec.
6. **`wi-x.ts`**:
   ```ts
   @customElement('wi-x')
   export class WiX extends WiElement(wiXSpec) {
     static override styles = css`${unsafeCSS(styles)}`;
     override render() { const p = this.props; return html`...`; }
     private onClick() { this.emit('wi-x-change', { value: this.props.label }); }
   }
   declare global { interface HTMLElementTagNameMap { 'wi-x': WiX } }
   ```
   No `@property` for spec props (internal state: `@state`). Read `this.props`, never `this.x`.
   If you override `willUpdate`, call `super.willUpdate(changed)` first.
7. **`index.ts`**: `export * from './spec'; export * from './wi-x';` and make sure
   `src/components/index.ts` re-exports `./wi-x`.
8. **Story** `stories/components/<group>/wi-x/wi-x.stories.ts`:
   `argTypes: argTypesFromSpec(wiXSpec)` (from `#stories/utils`); no hand-written prop argTypes.
9. **Test** `tests/units/components/wi-x.test.ts`: renders with defaults; one invalid value falls back and
   `wiXSpec.resolve({...}).issues` has the expected `{prop, expected}`; attribute usage (`setAttribute`) works;
   events carry the declared detail.
10. **README**: purpose, when/when-not, agent JSON example (+ one invalid one). No hand-written props table (S3 generates it).
11. Run `npm run typecheck` and `npx vitest run`; both must pass.

## 5. Open questions (for the human)

1. Runtime JSON Schema costs ~8.9 KB gz. Move `jsonSchema()` to build time (S3 `catalog.json`) and drop
   runtime `wiXSchema` exports? That would take the wi-button standalone from ~25 KB to ~16 KB gz.
2. Should elements warn in production? Currently always once per instance; could gate behind a dev flag.
3. Should the `WiButton*` compat names be deprecated after S4, once group/radio-group use `wiButtonSpec.embed()`?
4. `target` accepts any string (named frames). Keep it, or restrict to the 4 keywords for agents?
