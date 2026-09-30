import type { DocPage } from './types.js';

/**
 * Foundations → theming lab.
 *
 * The heavy lifting is done by `<docs-theming-lab>` (docs-src/guides/theming):
 * a specimen of every implemented component plus five preset buttons that
 * restyle it purely by setting CSS custom properties on the specimen
 * wrapper. See docs.local/style_system_evaluation_2026-09-30.md for the full
 * write-up of what each preset does and does not manage to reach.
 */
export const themingPage: DocPage = {
  id: 'theming',
  title: 'theming lab',
  category: 'Foundations',
  status: 'stable',
  summary:
    'Can the library be restyled without touching component code — purely ' +
    'through CSS custom properties? Five preset buttons apply plain-CSS ' +
    'token overrides to the specimen below (never to :root, never to ' +
    'component markup) so the gaps are visible, not just documented.',
  examples: [
    {
      title: 'Preset switcher + specimen',
      description:
        'Every preset is plain CSS text, shown unmodified in the panel on the ' +
        'right after you pick it. Read the comments in each preset for what ' +
        'that preset could and could not reach — they are the same notes as ' +
        'the evaluation doc, kept next to the tokens they describe.',
      html: `
        <docs-theming-lab></docs-theming-lab>
      `,
      json: {
        note: 'See docs-src/guides/theming/presets.ts for the preset source.',
        presets: ['brand', 'compact', 'soft', 'dark', 'enterprise'],
      },
    },
  ],
};

export default themingPage;
