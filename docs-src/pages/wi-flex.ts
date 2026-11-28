import type { DocPage } from './types.js';

// Placeholder boxes for visual demos
const BOX_COLORS = ['#6B3EA7', '#3867D6', '#13874A', '#C39024', '#F01941'];
const box = (letter: string, idx: number) =>
  `<div style="padding:12px 16px; background:${BOX_COLORS[idx]}; color:#fff; border-radius:4px; font-size:13px; font-weight:500; white-space:nowrap;">${letter}</div>`;

/**
 * Layout → wi-flex.
 *
 * Derived from src/components/wi-flex/README.md and spec.ts.
 * No events — wi-flex is a container, not interactive.
 */
export const wiFlexPage: DocPage = {
  id: 'wi-flex',
  title: 'wi-flex',
  category: 'Layout',
  status: 'stable',
  summary:
    'A slot-based flex container with token-constrained props. Use for ' +
    'arranging children in rows or columns with consistent spacing. ' +
    'For grid layouts, use wi-grid; for form fields, use wi-group.',
  examples: [
    {
      title: 'Default (row, gap 2)',
      description:
        'Default is <code>direction="row"</code>, <code>gap="2"</code>, ' +
        '<code>align-items="stretch"</code>, <code>justify-content="start"</code>, ' +
        '<code>wrap="nowrap"</code>.',
      html: `
        <wi-flex style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:60px;">
          ${box('A', 0)}${box('B', 1)}${box('C', 2)}
        </wi-flex>
      `,
      json: { component: 'wi-flex' },
    },
    {
      title: 'Direction',
      description:
        '<code>row</code>, <code>row-reverse</code>, <code>column</code>, ' +
        '<code>column-reverse</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">row (default)</h3>
          <wi-flex direction="row" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">row-reverse</h3>
          <wi-flex direction="row-reverse" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">column</h3>
          <wi-flex direction="column" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">column-reverse</h3>
          <wi-flex direction="column-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', direction: 'column' },
    },
    {
      title: 'Gap',
      description: '<code>0</code>–<code>4</code>, default <code>2</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=0</h3>
          <wi-flex gap="0" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=2 (default)</h3>
          <wi-flex gap="2" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=4</h3>
          <wi-flex gap="4" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', gap: '0' },
    },
    {
      title: 'Align',
      description:
        '<code>start</code>, <code>center</code>, <code>end</code>, ' +
        '<code>stretch</code> (default), <code>baseline</code>. Change the ' +
        'cross-axis alignment of children.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=start</h3>
          <wi-flex align-items="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${box('A', 0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=center</h3>
          <wi-flex align-items="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${box('A', 0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=end</h3>
          <wi-flex align-items="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${box('A', 0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=stretch (default)</h3>
          <wi-flex align-items="stretch" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${box('A', 0)}<div style="padding:12px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Stretch</div>${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align-items=baseline</h3>
          <wi-flex align-items="baseline" style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${box('A', 0)}<div style="padding:12px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:20px; font-weight:500;">Big</div>${box('C', 2)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', alignItems: 'center' },
    },
    {
      title: 'Justify',
      description:
        '<code>start</code>, <code>end</code>, <code>center</code>, ' +
        '<code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=start (default)</h3>
          <wi-flex justify-content="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=center</h3>
          <wi-flex justify-content="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=end</h3>
          <wi-flex justify-content="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-between</h3>
          <wi-flex justify-content="space-between" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-around</h3>
          <wi-flex justify-content="space-around" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify-content=space-evenly</h3>
          <wi-flex justify-content="space-evenly" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', justifyContent: 'space-between' },
    },
    {
      title: 'Wrap',
      description:
        '<code>nowrap</code> (default), <code>wrap</code>, <code>wrap-reverse</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=nowrap (default)</h3>
          <wi-flex wrap="nowrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap</h3>
          <wi-flex wrap="wrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap-reverse</h3>
          <wi-flex wrap="wrap-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}${box('D', 3)}${box('E', 4)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', wrap: 'wrap' },
    },
    {
      title: 'Inline and full width',
      description:
        '<code>inline</code> uses <code>inline-flex</code> so the container ' +
        'flows in text. <code>full-width</code> sets <code>width: 100%</code>.',
      html: `
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">inline (inline-flex)</h3>
          <div>
            Some text
            <wi-flex inline gap="1" style="vertical-align:middle; border:1px dashed #ccc; border-radius:4px; padding:4px;">
              ${box('A', 0)}${box('B', 1)}
            </wi-flex>
            more text flowing inline.
          </div>
          <h3 style="margin:16px 0 4px; font-size:0.875rem;">full-width (width: 100%)</h3>
          <wi-flex full-width gap="2" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${box('A', 0)}${box('B', 1)}${box('C', 2)}
          </wi-flex>
        </div>
      `,
      json: { component: 'wi-flex', inline: true, fullWidth: false },
    },
    {
      title: 'Toolbar composition',
      description:
        'Combine <code>wi-flex</code> with <code>wi-button</code> and ' +
        '<code>wi-divider</code> for a toolbar: <code>inline</code>, ' +
        '<code>align-items="center"</code>, <code>gap="1"</code>.',
      html: `
        <wi-flex inline align-items="center" gap="1" style="padding:8px; border:1px solid var(--color-gray-80); border-radius:6px;">
          <wi-button type="minor" size="small">Undo</wi-button>
          <wi-button type="minor" size="small">Redo</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small" icon="e8e1" icon-only label="Bold"></wi-button>
          <wi-button type="minor" size="small" icon="e8e2" icon-only label="Italic"></wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="major" size="small">Save</wi-button>
        </wi-flex>
      `,
      json: {
        component: 'wi-flex',
        inline: true,
        alignItems: 'center',
        gap: '1',
        _children: [
          { component: 'wi-button', label: 'Undo', type: 'minor', size: 'small' },
          { component: 'wi-divider', direction: 'vertical' },
          { component: 'wi-button', label: 'Save', type: 'major', size: 'small' },
        ],
      },
    },
    {
      title: 'Invalid input fallbacks',
      description:
        'Invalid enum values fall back to defaults: <code>direction</code> → ' +
        '<code>row</code>, <code>gap</code> → <code>2</code>, ' +
        '<code>align-items</code> → <code>stretch</code>.',
      html: `
        <wi-flex id="fallback-flex" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
          ${box('A', 0)}${box('B', 1)}
        </wi-flex>
      `,
      setup(root) {
        type Flex = HTMLElementTagNameMap['wi-flex'];
        const el = root.querySelector<Flex>('#fallback-flex');
        if (!el) return;
        // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
        (el as any).direction = 'diagonal';
        // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
        (el as any).gap = 'xs';
      },
      json: {
        note: 'Invalid: direction→row, gap→2.',
        component: 'wi-flex',
        direction: 'diagonal',
        gap: 'xs',
      },
    },
  ],
};

export default wiFlexPage;