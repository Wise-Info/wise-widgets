/**
 * Theming lab presets — docs-only.
 *
 * Each preset is PLAIN CSS text: a flat list of `--token: value;`
 * declarations. That text is:
 *   1. shown verbatim in the lab's textarea (single source of truth, never
 *      duplicated as a JS object), and
 *   2. parsed by `parseDeclarations()` and applied with `style.setProperty`
 *      on the specimen wrapper only — never on `document.documentElement` —
 *      so switching presets can never leak into the rest of the docs site.
 *
 * Every declaration here targets a CSS custom property that some shipped
 * component (src/components/**\/*.scss) already reads via `var(--token, …)`.
 * Nothing here edits src/. See docs.local/style_system_evaluation_2026-09-30.md
 * for what each preset does and does not manage to restyle, and why.
 */

export type ThemePreset = {
  id: string;
  label: string;
  /** One line shown under the preset button. */
  blurb: string;
  /** Plain CSS custom-property declarations (no selector wrapper). */
  css: string;
};

const BASE_BLURB = 'The library defaults — no overrides applied.';

export const BASE_PRESET: ThemePreset = {
  id: 'base',
  label: 'Base',
  blurb: BASE_BLURB,
  css: '/* no custom properties set — this is the library default */',
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'brand',
    label: 'Brand swap',
    blurb: 'Teal brand + warm-taupe neutral, full 11-step scales.',
    css: `/* Brand swap — teal "major", warm taupe "minor".
   wi-button / wi-radio / wi-checkbox / wi-switch / wi-input all derive their
   default color from --color-major or --color-minor, so those two alone go
   a long way. BUT several components reference a *specific numbered step*
   of the scale directly (wi-divider's line is --color-minor-80, wi-group's
   label is --color-minor), not just the semantic base — so a full, correct
   brand swap needs the whole 11-step ramp, not one token. There is no
   runtime "shift this hue" primitive; every step must be restated. */
--color-major-4: oklch(15% 0.035 200);
--color-major-10: oklch(25% 0.06 200);
--color-major-20: oklch(37% 0.08 200);
--color-major-30: oklch(47% 0.09 200);
--color-major-40: oklch(55% 0.1 200);
--color-major-50: oklch(63% 0.1 200);
--color-major-60: oklch(71% 0.09 200);
--color-major-70: oklch(79% 0.07 200);
--color-major-80: oklch(86% 0.05 200);
--color-major-90: oklch(93% 0.03 200);
--color-major-96: oklch(97% 0.015 200);
--color-major: var(--color-major-30);
--color-major-highlight: var(--color-major-20);

--color-minor-4: oklch(20% 0.015 70);
--color-minor-10: oklch(31% 0.02 70);
--color-minor-20: oklch(44% 0.025 70);
--color-minor-30: oklch(54% 0.03 70);
--color-minor-40: oklch(63% 0.035 70);
--color-minor-50: oklch(70% 0.03 70);
--color-minor-60: oklch(77% 0.025 70);
--color-minor-70: oklch(83% 0.018 70);
--color-minor-80: oklch(89% 0.012 70);
--color-minor-90: oklch(95% 0.006 70);
--color-minor-96: oklch(98% 0.003 70);
--color-minor: var(--color-minor-40);
--color-minor-highlight: var(--color-minor-30);`,
  },
  {
    id: 'compact',
    label: 'Compact',
    blurb: 'Smaller controls, tighter gaps, smaller radius.',
    css: `/* Compact — shrink the control-height steps that [size] selects from,
   tighten the gap scale directly (gap-N happens to alias size-N, so this
   also keeps them independent of the control-height change above), and
   pull in both of the two DIFFERENT radius fallback names components use
   (see "Soft" and the evaluation doc for why there are two). Note: this
   does NOT shrink wi-button's capsule shape or wi-switch's pill track —
   those hardcode 9999px / --border-radius-pill and never asked for
   --border-radius-base or --radius in the first place. */
--size-3: 20px;   /* size="small"  was 24px */
--size-4: 26px;   /* size="middle" (default) was 32px */
--size-5: 32px;   /* size="large"  was 40px */
--size-6: 38px;   /* size="extra"  was 48px */

--gap-0: 0px;
--gap-1: 4px;
--gap-2: 8px;
--gap-3: 12px;
--gap-4: 16px;

--border-radius-base: 3px;  /* read by wi-button, wi-*-group "whole" fusion */
--radius: 3px;              /* wi-input's OWN fallback name — see Soft preset */
--border-radius-sm: 2px;    /* wi-checkbox's symbol corner */

--font-size-sm: 11px;       /* wi-divider / wi-group labels, .wi-prompt text */
--duration-base: 120ms;`,
  },
  {
    id: 'soft',
    label: 'Soft',
    blurb: 'Larger radius, roomier spacing.',
    css: `/* Soft — larger radius, more breathing room. wi-input reads its radius
   from --radius (its own private fallback name), NOT --border-radius-base
   (what wi-button and the *-group fusion corners read) or --border-radius-sm
   (what wi-checkbox's box reads). All three must be set to the same value
   for the specimen to look like one coherent "soft" theme — that is three
   parallel token names carrying the same design intent, verified live below.
   --border-radius-pill is already 999px by default, so wi-switch needs no
   change to look "soft"; it also means a rounder look cannot be pushed any
   further via tokens. There is no border-color / border-softness token
   separate from the component's semantic color, so "softer borders" is
   approximated with radius + spacing only. */
--border-radius-base: 14px;
--radius: 14px;
--border-radius-sm: 10px;

--gap-0: 0px;
--gap-1: 12px;
--gap-2: 20px;
--gap-3: 28px;
--gap-4: 36px;`,
  },
  {
    id: 'dark',
    label: 'Dark',
    blurb: 'Dark surface, light text, patched gaps.',
    css: `/* Dark — reuses the library's own light/black scale flip (the same values
   src/styles/colors.scss's ".dark" mixin sets) but WITHOUT flipping
   --color-whitest/--color-blackest: those back type="major"/"submit" button
   label color, and the library's own .dark mixin DOES flip them, which
   flips a white label to near-black on an unchanged brand-purple
   background — a real contrast bug in the shipped dark theme (verified with
   Playwright, see evaluation doc). Leaving them alone here is the fix.

   --color-text / --color-text-muted are read by wi-radio, wi-checkbox,
   wi-switch and the shared .wi-prompt partial (wi-input/-switch/-group
   helper text) but are NEVER assigned anywhere in src/styles for EITHER
   theme — every reference is only a var(--color-text, #333) fallback. On a
   dark surface those labels stay near-black unless patched here.

   wi-input's prefix/suffix adornment background is hardcoded to
   --color-gray-90 (a fixed light step) instead of a theme-aware surface
   token, so it also needs a direct patch or it stays light-mode-colored. */
--color-white: oklch(21% 0 0);
--color-black: oklch(96% 0 0);
--color-background: oklch(21% 0 0);
--color-gray-96: oklch(21% 0 0);
--color-gray-90: oklch(26% 0 0);
--color-gray-80: oklch(32% 0 0);
--color-gray-70: oklch(40% 0 0);
--color-disabled: oklch(34% 0 0);

--color-text: oklch(95% 0 0);          /* not defined anywhere upstream */
--color-text-muted: oklch(68% 0 0);    /* not defined anywhere upstream */
--wi-input-adornment-background: oklch(28% 0 0); /* hardcoded to gray-90 otherwise */`,
  },
  {
    id: 'enterprise',
    label: 'High contrast',
    blurb: 'Stronger borders, square corners, no tints.',
    css: `/* High contrast / enterprise — heavier borders, square corners.
   Two of the three border-width fallback names components actually read
   (wi-button uses --border-width-base; wi-input / wi-checkbox / wi-radio use
   --border-width-thin for the SAME "default weight" concept) must both be
   set, plus --border-width-heavy for the checkbox/radio/switch focus rings.
   Square corners hit the same three-radius-name issue as "Soft" — and, same
   as always, wi-button's capsule shape and wi-switch's pill track ignore all
   of it (hardcoded 9999px / --border-radius-pill).

   "No tints": the ~8% color-mix() hover tint on minor/text buttons is a
   literal percentage baked into src/components/wi-button/wi-button.scss —
   it is not backed by any custom property, so it CANNOT be removed from
   here. The only reachable hook is --hover-color, which only affects the
   default (un-usage'd) button color, not usage="safe/notice/caution/danger"
   (those set --button-hover-color directly, bypassing --hover-color).

   There is no shared focus-ring token at all, and wi-button sets
   "outline: none" unconditionally with no custom-property hook to restore
   one — so this preset, whose whole point is stronger visible affordances,
   cannot add a focus ring to wi-button through tokens. That is the single
   biggest gap this lab found; see the evaluation doc. */
--border-width-base: 2px;
--border-width-thin: 2px;
--border-width-heavy: 4px;

--border-radius-base: 0px;
--radius: 0px;
--border-radius-sm: 0px;

--color-disabled: oklch(55% 0 0);
--hover-color: var(--color-major);`,
  },
];

export const ALL_PRESETS: ThemePreset[] = [BASE_PRESET, ...THEME_PRESETS];

/** All custom-property names any preset touches — used to clear a previous
 * preset before applying the next one, so presets never stack. */
export const ALL_TOKEN_NAMES: string[] = Array.from(
  new Set(
    THEME_PRESETS.flatMap((preset) => parseDeclarations(preset.css).map((d) => d.name)),
  ),
);

export type Declaration = { name: string; value: string };

/** Parses `--token: value;` lines out of a preset's CSS text, ignoring
 * comments and blank lines. Intentionally simple (no nested braces/strings
 * beyond what these presets use) — the CSS text is the source of truth for
 * humans reading the textarea; this only needs to survive it. */
export function parseDeclarations(css: string): Declaration[] {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations: Declaration[] = [];
  for (const rawLine of withoutComments.split('\n')) {
    const line = rawLine.trim().replace(/;\s*$/, '');
    if (!line.startsWith('--')) continue;
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const name = line.slice(0, colonIndex).trim();
    const value = line.slice(colonIndex + 1).trim();
    if (name && value) declarations.push({ name, value });
  }
  return declarations;
}
