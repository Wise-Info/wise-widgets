import type { DocPage } from './types.js';

const tile = (label: string) =>
  `<div style="padding:16px; background:var(--color-major, #3867d6); color:white; border-radius:4px;">${label}</div>`;

export const wiGridPage: DocPage = {
  id: 'wi-grid',
  title: 'wi-grid',
  category: 'Layout',
  status: 'beta',
  summary:
    'Arrange slotted children in equal-width grid columns with token-based gaps. ' +
    'For a semantic group with an optional label, use wi-group.',
  examples: [
    {
      title: 'Three columns',
      description: 'Set <code>columns</code> from 1 to 12. The default is 1. Each column is an equal-width Grid track; this is not CSS multi-column layout.',
      html: `<wi-grid columns="3" gap="2" style="width:100%">${tile('One')}${tile('Two')}${tile('Three')}${tile('Four')}${tile('Five')}</wi-grid>`,
      json: { component: 'wi-grid', columns: '3', gap: '2' },
    },
    {
      title: 'Column counts',
      description: 'The same children arranged in two and four columns.',
      html: `<div class="docs-col docs-col--stretch">
        <wi-grid columns="2" gap="1">${tile('One')}${tile('Two')}${tile('Three')}${tile('Four')}</wi-grid>
        <wi-grid columns="4" gap="1">${tile('One')}${tile('Two')}${tile('Three')}${tile('Four')}</wi-grid>
      </div>`,
      json: { component: 'wi-grid', columns: '4', gap: '1' },
    },
    {
      title: 'Gap tokens',
      description: '<code>gap</code> accepts project spacing tokens 0–4; the default is 2. These values are not CSS pixels or Tailwind spacing values.',
      html: `<div class="docs-col docs-col--stretch">
        <wi-grid columns="3" gap="0">${tile('One')}${tile('Two')}${tile('Three')}</wi-grid>
        <wi-grid columns="3" gap="3">${tile('One')}${tile('Two')}${tile('Three')}</wi-grid>
      </div>`,
      json: { component: 'wi-grid', columns: '3', gap: '3' },
    },
    {
      title: 'Align grid items',
      description: '<code>justify-items</code> positions each item within its grid cell.',
      html: `<wi-grid columns="3" justify-items="center" gap="2" style="width:100%; border:1px dashed #999">${tile('One')}${tile('Two')}${tile('Three')}</wi-grid>`,
      json: { component: 'wi-grid', columns: '3', justifyItems: 'center', gap: '2' },
    },
    {
      title: 'Inline grid',
      description: 'Use <code>inline</code> to participate in inline flow.',
      html: `<div>Before <wi-grid inline columns="2" gap="1">${tile('One')}${tile('Two')}</wi-grid> after</div>`,
      json: { component: 'wi-grid', inline: true, columns: '2' },
    },
  ],
};

export default wiGridPage;
