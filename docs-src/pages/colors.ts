import type { DocPage } from './types.js';

/**
 * Foundations → colors.
 *
 * The heavy lifting is done by the existing `<color-guide>` element
 * (docs-src/guides/colors); this page mounts it and adds quick reference
 * swatches for the tokens the library actually exposes on `:root`.
 */
export const colorsPage: DocPage = {
  id: 'colors',
  title: 'colors',
  category: 'Foundations',
  status: 'stable',
  summary:
    'Color scales and the CSS custom properties every component consumes. ' +
    'Tokens are defined in src/styles/colors.scss, sizes in src/styles/sizes.scss, ' +
    'fonts in src/styles/fonts.scss; all of them adapt to prefers-color-scheme.',
  examples: [
    {
      title: 'Color scale playground',
      description:
        'The existing <code>&lt;color-guide&gt;</code> element from ' +
        '<code>docs-src/guides/colors</code>. Add scales, tweak gamma and swatch ' +
        'steps; edits persist to <code>localStorage</code> ' +
        '(<code>wise-widgets-color-scales</code>).',
      html: `
        <color-guide style="--color-guide-padding: 0; background: transparent;"></color-guide>
      `,
      json: {
        storageKey: 'wise-widgets-color-scales',
        scales: [
          {
            id: '1',
            scaleName: 'major',
            sourceFormat: 'hex',
            sourceColor: '#8854D0',
            swatchCount: 11,
            distributionType: 'manual',
            swatchSteps: [4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 96],
            rangeMin: 0,
            rangeMax: 100,
            gamma: 0.618,
            autoChromaScaling: true,
            useGlobalConfig: true,
          },
        ],
      },
    },
    {
      title: 'Core palette tokens',
      description:
        '<code>--color-major</code> is the brand purple, <code>--color-minor</code> ' +
        'the blue-gray neutral. Each hue ships an 11-step scale ' +
        '(<code>-4 … -96</code>) that flips in dark mode.',
      html: `
        <div class="docs-col">
          <div class="docs-row docs-row--tight">
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-4);"></span>
              <code class="docs-caption">major-4</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-10);"></span>
              <code class="docs-caption">major-10</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-20);"></span>
              <code class="docs-caption">major-20</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-30);"></span>
              <code class="docs-caption">major-30</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major);"></span>
              <code class="docs-caption">--color-major</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-50);"></span>
              <code class="docs-caption">major-50</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-70);"></span>
              <code class="docs-caption">major-70</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-90);"></span>
              <code class="docs-caption">major-90</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-96);"></span>
              <code class="docs-caption">major-96</code>
            </div>
          </div>
          <div class="docs-row docs-row--tight">
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-10);"></span>
              <code class="docs-caption">minor-10</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-30);"></span>
              <code class="docs-caption">minor-30</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor);"></span>
              <code class="docs-caption">--color-minor</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-60);"></span>
              <code class="docs-caption">minor-60</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-80);"></span>
              <code class="docs-caption">minor-80</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-20);"></span>
              <code class="docs-caption">gray-20</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray);"></span>
              <code class="docs-caption">--color-gray</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-80);"></span>
              <code class="docs-caption">gray-80</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-96);"></span>
              <code class="docs-caption">gray-96</code>
            </div>
          </div>
        </div>
      `,
    },
    {
      title: 'Semantic tokens',
      description:
        'Intent colors used by the <code>usage</code> prop: ' +
        '<code>safe</code> / <code>notice</code> / <code>caution</code> / ' +
        '<code>danger</code>, plus the surface tokens the docs shell itself uses.',
      html: `
        <div class="docs-row docs-row--tight">
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-safe);"></span>
            <code class="docs-caption">--color-safe</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-safe-highlight);"></span>
            <code class="docs-caption">safe-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-notice);"></span>
            <code class="docs-caption">--color-notice</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-notice-highlight);"></span>
            <code class="docs-caption">notice-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-caution);"></span>
            <code class="docs-caption">--color-caution</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-caution-highlight);"></span>
            <code class="docs-caption">caution-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-danger);"></span>
            <code class="docs-caption">--color-danger</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-danger-highlight);"></span>
            <code class="docs-caption">danger-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-background); border: 1px solid var(--color-gray-80);"></span>
            <code class="docs-caption">--color-background</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-disabled);"></span>
            <code class="docs-caption">--color-disabled</code>
          </div>
        </div>
      `,
    },
    {
      title: 'Size scale',
      description:
        'Every spacing and control size comes from an 8px base: ' +
        '<code>--size-1</code> = 8px … <code>--size-8</code> = 64px, with aliases ' +
        '<code>--size-micro … --size-macro</code> and <code>--size-xs … --size-xl</code>. ' +
        'The global rule <code>[size="small"] { --size: … }</code> is what component ' +
        '<code>size</code> props consume.',
      html: `
        <div class="docs-col docs-col--stretch">
          <div class="docs-row docs-row--tight" style="align-items: flex-end;">
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-1); background: var(--color-major-70);"></span>
              <code class="docs-caption">size-1 · 8</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-2); background: var(--color-major-60);"></span>
              <code class="docs-caption">size-2 · 16</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-3); background: var(--color-major-50);"></span>
              <code class="docs-caption">size-3 · 24</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-4); background: var(--color-major-40);"></span>
              <code class="docs-caption">size-4 · 32</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-5); background: var(--color-major-30);"></span>
              <code class="docs-caption">size-5 · 40</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-6); background: var(--color-major-20);"></span>
              <code class="docs-caption">size-6 · 48</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-8); background: var(--color-major-10);"></span>
              <code class="docs-caption">size-8 · 64</code>
            </div>
          </div>
        </div>
      `,
    },
    {
      title: 'Typography tokens',
      description:
        'IBM Plex Sans / Serif / Mono are served from <code>node_modules/@ibm</code> ' +
        '(the docs <code>publicDir</code>); Material Symbols Outlined backs ' +
        '<code>&lt;wi-icon&gt;</code>. <code>body</code> gets <code>font: var(--text-base)</code>.',
      html: `
        <div class="docs-col">
          <span style="font-family: var(--font-sans); font-size: 20px;">
            IBM Plex Sans — var(--font-sans)
          </span>
          <span style="font-family: var(--font-serif); font-size: 20px;">
            IBM Plex Serif — var(--font-serif)
          </span>
          <span style="font-family: var(--font-mono); font-size: 16px;">
            IBM Plex Mono — var(--font-mono)
          </span>
          <span style="font-family: var(--font-icon); font-size: 24px;">
            &#xe88a; &#xe5ca; &#xe161; &#xe872; — var(--font-icon)
          </span>
        </div>
      `,
    },
  ],
};

export default colorsPage;
