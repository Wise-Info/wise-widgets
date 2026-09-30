import type { DocPage } from './types.js';

/**
 * Layout → wi-divider.
 *
 * Derived from src/components/wi-divider/README.md and spec.ts.
 * No events, no property-only props — everything works as attributes.
 */
export const wiDividerPage: DocPage = {
  id: 'wi-divider',
  title: 'wi-divider',
  category: 'Layout',
  status: 'stable',
  summary:
    'A visual separator line with an optional label. Use to divide content ' +
    'sections or items. For flex-based spacing, use wi-flex or wi-group instead.',
  examples: [
    {
      title: 'Horizontal (default)',
      description:
        'A plain horizontal divider between blocks of content. Default ' +
        '<code>direction</code> is <code>horizontal</code>, <code>lineStyle</code> ' +
        'is <code>solid</code>, <code>spacing</code> is <code>2</code>.',
      html: `
        <div style="border:1px solid var(--color-gray-80); padding: 16px; border-radius: 4px;">
          <p>Content above</p>
          <wi-divider></wi-divider>
          <p>Content below</p>
        </div>
      `,
      json: { component: 'wi-divider' },
    },
    {
      title: 'Vertical (inline flex)',
      description:
        'Set <code>direction="vertical"</code> inside a flex row. The divider ' +
        'renders as an inline vertical stroke separating items.',
      html: `
        <div style="display:flex; align-items:center; border:1px solid var(--color-gray-80); padding: 16px; border-radius: 4px; height: 64px;">
          <span>Left</span>
          <wi-divider direction="vertical"></wi-divider>
          <span>Middle</span>
          <wi-divider direction="vertical"></wi-divider>
          <span>Right</span>
        </div>
      `,
      json: { component: 'wi-divider', direction: 'vertical' },
    },
    {
      title: 'Line styles',
      description:
        '<code>lineStyle</code>: <code>solid</code>, <code>dashed</code>, <code>dotted</code>.',
      html: `
        <div class="docs-col">
          <wi-divider line-style="solid"></wi-divider>
          <wi-divider line-style="dashed"></wi-divider>
          <wi-divider line-style="dotted"></wi-divider>
        </div>
      `,
      json: { component: 'wi-divider', lineStyle: 'dashed' },
    },
    {
      title: 'Label positions',
      description:
        '<code>labelPosition</code>: <code>start</code>, <code>center</code> (default), ' +
        '<code>end</code>. Only applies when <code>label</code> is non-empty.',
      html: `
        <div class="docs-col">
          <wi-divider label="Start" label-position="start"></wi-divider>
          <wi-divider label="Center" label-position="center"></wi-divider>
          <wi-divider label="End" label-position="end"></wi-divider>
        </div>
      `,
      json: { component: 'wi-divider', label: 'Center', labelPosition: 'center' },
    },
    {
      title: 'Spacing',
      description:
        '<code>spacing</code>: <code>0</code>–<code>4</code>, controls the vertical ' +
        'margin around the line.',
      html: `
        <div class="docs-col">
          <p>spacing=0</p>
          <wi-divider spacing="0"></wi-divider>
          <p>spacing=1</p>
          <wi-divider spacing="1"></wi-divider>
          <p>spacing=2 (default)</p>
          <wi-divider spacing="2"></wi-divider>
          <p>spacing=3</p>
          <wi-divider spacing="3"></wi-divider>
          <p>spacing=4</p>
          <wi-divider spacing="4"></wi-divider>
        </div>
      `,
      json: { component: 'wi-divider', spacing: '2' },
    },
    {
      title: 'Usage',
      description:
        '<code>usage</code>: <code>normal</code>, <code>muted</code>, <code>safe</code>, ' +
        '<code>notice</code>, <code>caution</code>, <code>danger</code>. Changes the line color.',
      html: `
        <div class="docs-col">
          <wi-divider usage="normal" label="normal"></wi-divider>
          <wi-divider usage="muted" label="muted"></wi-divider>
          <wi-divider usage="safe" label="safe"></wi-divider>
          <wi-divider usage="notice" label="notice"></wi-divider>
          <wi-divider usage="caution" label="caution"></wi-divider>
          <wi-divider usage="danger" label="danger"></wi-divider>
        </div>
      `,
      json: { component: 'wi-divider', usage: 'muted' },
    },
    {
      title: 'Toolbar composition',
      description:
        'Vertical dividers with <code>spacing="0"</code> between buttons in a toolbar. ' +
        'Combine with <a href="#/wi-flex">wi-flex</a> for the container.',
      html: `
        <div style="display:flex; align-items:center; gap: 4px; padding: 8px; border:1px solid var(--color-gray-80); border-radius: 4px;">
          <wi-button type="minor" size="small">Cut</wi-button>
          <wi-button type="minor" size="small">Copy</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small">Paste</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small" icon="e8e1" icon-only label="Settings"></wi-button>
        </div>
      `,
      json: {
        component: 'wi-divider',
        direction: 'vertical',
        spacing: '0',
      },
    },
    {
      title: 'Invalid input fallbacks',
      description:
        'Unknown enum values fall back to defaults: <code>direction</code> → ' +
        '<code>horizontal</code>, <code>lineStyle</code> → <code>solid</code>, ' +
        '<code>spacing</code> → <code>2</code>, <code>usage</code> → <code>normal</code>.',
      html: `
        <wi-divider id="fallback-divider" label="Fallback"></wi-divider>
      `,
      setup(root) {
        type Divider = HTMLElementTagNameMap['wi-divider'];
        const el = root.querySelector<Divider>('#fallback-divider');
        if (!el) return;
        // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
        (el as any).direction = 'diagonal';
        // biome-ignore lint/suspicious/noExplicitAny: deliberate invalid input
        (el as any).spacing = '999';
      },
      json: {
        note: 'Invalid values fall back: direction→horizontal, spacing→2.',
        component: 'wi-divider',
        direction: 'diagonal',
        spacing: '999',
      },
    },
  ],
};

export default wiDividerPage;