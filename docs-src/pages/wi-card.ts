import type { DocExample, DocPage } from './types.js';

const cardImports =
  "import 'wise-widgets/styles';\nimport 'wise-widgets/wi-card';";
const indent = (source: string, spaces: number) =>
  source
    .split('\n')
    .map((line) => ' '.repeat(spaces) + line)
    .join('\n');

function cardExample(
  title: string,
  description: string,
  html: string,
  imports = cardImports,
): DocExample {
  return {
    title,
    description,
    html,
    sources: {
      html: `${html}\n\n<script type="module">\n${indent(imports, 2)}\n</script>`,
      react: `${imports}\n\nexport default function Example() {\n  return (\n${indent(html, 4)}\n  );\n}`,
      vue: `<script setup>\n${imports}\n</script>\n\n<template>\n${indent(html, 2)}\n</template>`,
    },
  };
}

export const wiCardPage: DocPage = {
  id: 'wi-card',
  title: 'wi-card',
  category: 'Data Display',
  status: 'stable',
  summary:
    'A surface for related content with optional header and footer slots. ' +
    'The examples use package imports with a bundler. In Vue, configure the template compiler to treat wi-* tags as custom elements.',
  examples: [
    cardExample(
      'Content only',
      'Place the main content directly inside the card.',
      `<wi-card>
  <p>Weekly service summary is available.</p>
</wi-card>`,
    ),
    cardExample(
      'Header and footer',
      'Supply a native heading and an interactive footer. The detail disclosure keeps its native keyboard behavior.',
      `<wi-card>
  <h3 slot="header">Workspace access</h3>
  <p>Your subscription includes access for five members.</p>
  <details slot="footer">
    <summary>View access details</summary>
    <p>Workspace administrators can invite new members.</p>
  </details>
</wi-card>`,
    ),
    cardExample(
      'Header only',
      'Assign a heading with the appropriate level for the surrounding page.',
      `<wi-card>
  <h3 slot="header">Release notes</h3>
  <p>The latest update adds compact navigation.</p>
</wi-card>`,
    ),
    cardExample(
      'Footer only',
      'Use the footer for supporting information. An unassigned header reserves no space.',
      `<wi-card>
  <p>Your weekly report is ready.</p>
  <small slot="footer">Generated this morning.</small>
</wi-card>`,
    ),
    cardExample(
      'Long content',
      'Resize the viewport to see long headings and unbroken text wrap within the card.',
      `<wi-card>
  <h3 slot="header">Summary of updates for the community workspace</h3>
  <p>Report reference: community-workspace-weekly-report-unreviewed-items-follow-up</p>
</wi-card>`,
    ),
    cardExample(
      'Details card',
      'Use <a href="#/wi-key-value">wi-key-value</a> for individual fields inside the card.',
      `<wi-card>
  <h3 slot="header">Workshop registration</h3>
  <wi-key-value label="Status" value="Confirmed"></wi-key-value>
  <wi-key-value label="Waitlist position" value="0"></wi-key-value>
  <small slot="footer">Registration details are available by email.</small>
</wi-card>`,
      `${cardImports}\nimport 'wise-widgets/wi-key-value';`,
    ),
  ],
};

export default wiCardPage;
