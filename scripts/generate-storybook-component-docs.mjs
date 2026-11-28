import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const output = 'stories/component-docs';
const titles = new Map();
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (file.endsWith('.stories.ts')) {
      const source = readFileSync(file, 'utf8');
      const title = source.match(/title:\s*['"]([^'"]+)['"]/)?.[1];
      if (title) titles.set(title.split('/').at(-1), title);
    }
  }
}
collect('stories/components');
mkdirSync(output, { recursive: true });
for (const entry of readdirSync(output)) if (entry.endsWith('.mdx') || entry.endsWith('.stories.ts')) rmSync(join(output, entry));
const components = readdirSync('src/components', { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('wi-'))
  .map((entry) => ({ name: entry.name, directory: entry.name }));
for (const entry of components) {
  const title = titles.get(entry.name) ?? `Components/Other/${entry.name}`;
  if (!titles.has(entry.name)) {
    const module = `../../src/components/${entry.directory}/${entry.name}.ts`;
    const story = `import '${module}';\n\nexport default { title: '${title}', component: '${entry.name}' };\n\nexport const Placeholder = { render: () => document.createElement('${entry.name}') };\n`;
    writeFileSync(join(output, `${entry.name}.stories.ts`), story);
  }
  for (const doc of ['README', 'AGENTS']) {
    const file = join(output, `${entry.name}-${doc.toLowerCase()}.mdx`);
    const source = relative(output, join('src/components', entry.directory, `${doc}.md`)).replaceAll('\\', '/');
    writeFileSync(file, `import { Meta, Markdown } from '@storybook/addon-docs/blocks';\nimport content from '${source}?raw';\n\n<Meta title="${title}/${doc}" />\n\n<Markdown>{content}</Markdown>\n`);
  }
}
