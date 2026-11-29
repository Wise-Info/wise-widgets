import type { DocPage } from './types.js';

const imports =
  "import 'wise-widgets/styles';\nimport 'wise-widgets/wi-key-value';";

function staticExample(markup: string) {
  const jsx = markup.replace(
    'style="max-inline-size: 16rem;"',
    "style={{ maxInlineSize: '16rem' }}",
  );
  return {
    html: markup,
    sources: {
      html: `${markup}\n\n<script type="module">\n  ${imports.replaceAll('\n', '\n  ')}\n</script>`,
      react: `${imports}\n\nexport default function Example() {\n  return (\n    ${jsx.replaceAll('\n', '\n    ')}\n  );\n}`,
      vue: `<script setup>\n${imports}\n</script>\n\n<template>\n  ${markup.replaceAll('\n', '\n  ')}\n</template>`,
    },
  };
}

export const wiKeyValuePage: DocPage = {
  id: 'wi-key-value',
  title: 'wi-key-value',
  category: 'Data Display',
  status: 'stable',
  summary:
    'Display a name and its associated value. Add a visible label and supply plain text, a number, or rich content.',
  examples: [
    {
      title: 'A text value',
      description:
        'The HTML attribute preserves the leading zeroes. For the Vue example, configure the template compiler to treat <code>wi-*</code> tags as custom elements.',
      ...staticExample(
        '<wi-key-value label="Reference" value="007"></wi-key-value>',
      ),
    },
    {
      title: 'Horizontal layout',
      description: 'Keep the label and value on the same row.',
      ...staticExample(
        '<wi-key-value label="Status" value="Ready" direction="horizontal"></wi-key-value>',
      ),
    },
    {
      title: 'Missing values and zero',
      description:
        'A missing value displays an em dash. A JavaScript number is displayed even when it is zero.',
      html: `
        <div class="docs-col">
          <wi-key-value label="Assigned to"></wi-key-value>
          <wi-key-value id="wi-key-value-example-items" label="Items"></wi-key-value>
        </div>
      `,
      setup(root) {
        const items = root.querySelector<HTMLElementTagNameMap['wi-key-value']>(
          '#wi-key-value-example-items',
        );
        if (items) items.value = 0;
      },
      sources: {
        html: `
<wi-key-value label="Assigned to"></wi-key-value>
<wi-key-value id="items" label="Items"></wi-key-value>

<script type="module">
  ${imports.replaceAll('\n', '\n  ')}
  document.getElementById('items').value = 0;
</script>
        `,
        react: `
${imports}

export default function Example() {
  return (
    <>
      <wi-key-value label="Assigned to"></wi-key-value>
      <wi-key-value label="Items" value={0}></wi-key-value>
    </>
  );
}
        `,
        vue: `
<script setup>
${imports}
</script>

<template>
  <wi-key-value label="Assigned to"></wi-key-value>
  <wi-key-value label="Items" :value.prop="0"></wi-key-value>
</template>
        `,
      },
    },
    {
      title: 'Rich value',
      description:
        'Use the default slot for a link or other formatted content.',
      ...staticExample(`<wi-key-value label="Support" direction="horizontal">
  <a href="mailto:help@example.com">Email support</a>
</wi-key-value>`),
    },
    {
      title: 'Long values',
      description: 'Long text can wrap inside a narrow container.',
      ...staticExample(`<div style="max-inline-size: 16rem;">
  <wi-key-value direction="horizontal"
    label="Reference" value="archive-2026-00140005001992-0123456789012345">
  </wi-key-value>
</div>`),
    },
  ],
};
