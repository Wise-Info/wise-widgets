import type { DocPage } from './types.js';

type Group = HTMLElementTagNameMap['wi-group'];

/**
 * Layout → wi-group.
 *
 * Derived from src/components/wi-group/README.md: a constrained layout
 * primitive with a label, the shared flex props and a small `items` array.
 */
export const wiGroupPage: DocPage = {
  id: 'wi-group',
  title: 'wi-group',
  category: 'Layout',
  status: 'stable',
  summary:
    'A semantic group for related content, with an optional label and shared Flex or Grid layout. ' +
    'Use wi-flex or wi-grid for layout alone, and specialized groups for selection.',
  examples: [
    {
      title: 'items (mixed kinds)',
      description:
        '<code>items</code> is a JavaScript property; assign it after registration. ' +
        'Supported kinds are text, icon, button and radio. Generated items precede children when both are present.',
      html: `
        <wi-group label="Tools" gap="2"></wi-group>
      `,
      setup(root) {
        const el = root.querySelector<Group>('wi-group');
        if (!el) return;
        el.items = [
          { kind: 'text', label: 'Status' },
          { kind: 'icon', props: { icon: 'e88a' } },
          { kind: 'button', props: { label: 'Open', type: 'minor' } },
          { kind: 'radio', props: { label: 'Enabled', value: 'enabled' } },
        ];
      },
      sources: {
        html: `<wi-group id="tools" label="Tools"></wi-group>
<script type="module">
  import 'wise-widgets/styles';
  import 'wise-widgets/wi-group';
  const group = document.querySelector('#tools');
  group.items = [
    { kind: 'text', label: 'Status' },
    { kind: 'icon', props: { icon: 'e88a' } },
    { kind: 'button', props: { label: 'Open', type: 'minor' } },
    { kind: 'radio', props: { label: 'Enabled', value: 'enabled' } },
  ];
</script>`,
        react: `import { useEffect, useRef } from 'react';
import 'wise-widgets/styles';
import 'wise-widgets/wi-group';

export function Tools() {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.items = [
      { kind: 'text', label: 'Status' },
      { kind: 'icon', props: { icon: 'e88a' } },
      { kind: 'button', props: { label: 'Open', type: 'minor' } },
      { kind: 'radio', props: { label: 'Enabled', value: 'enabled' } },
    ];
  }, []);
  return <wi-group ref={ref} label="Tools" />;
}`,
        vue: `<script setup>
import { ref, onMounted } from 'vue';
import 'wise-widgets/styles';
import 'wise-widgets/wi-group';
const group = ref(null);
onMounted(() => {
  group.value.items = [
    { kind: 'text', label: 'Status' },
    { kind: 'icon', props: { icon: 'e88a' } },
    { kind: 'button', props: { label: 'Open', type: 'minor' } },
    { kind: 'radio', props: { label: 'Enabled', value: 'enabled' } },
  ];
});
</script>
<template><wi-group ref="group" label="Tools" /></template>`,
      },
      json: {
        component: 'wi-group',
        label: 'Tools',
        gap: '2',
        items: [
          { kind: 'text', label: 'Status' },
          { kind: 'icon', props: { icon: 'e88a' } },
          { kind: 'button', props: { label: 'Open', type: 'minor' } },
          { kind: 'radio', props: { label: 'Enabled', value: 'enabled' } },
        ],
      },
    },
    {
      title: 'Items and children together',
      description: 'Generated items are followed by slotted children; whitespace does not hide items.',
      html: `<wi-group id="mixed-group" label="Tools"><span>Manual item</span></wi-group>`,
      setup(root) {
        const group = root.querySelector<Group>('#mixed-group');
        if (group) group.items = [{ kind: 'text', label: 'Generated item' }];
      },
      sources: {
        html: `<wi-group id="mixed-group" label="Tools"><span>Manual item</span></wi-group>
<script type="module">
  import 'wise-widgets/styles';
  import 'wise-widgets/wi-group';
  document.querySelector('#mixed-group').items = [{ kind: 'text', label: 'Generated item' }];
</script>`,
      },
    },
    {
      title: 'label, required and inline',
      description:
        '<code>label</code> renders a caption and becomes the ' +
        '<code>aria-label</code> of the inner <code>role="group"</code> div; ' +
        '<code>required</code> displays a required indicator, but does not enable native form validation; <code>inline</code> makes the host ' +
        'inline-flex so the group can sit inside a sentence.',
      html: `
        <div class="docs-col">
          <wi-group label="Field set" required gap="1">
            <wi-button size="small" type="minor" label="One"></wi-button>
            <wi-button size="small" type="minor" label="Two"></wi-button>
          </wi-group>
          <p>
            Inline group:
            <wi-group inline gap="1">
              <wi-button size="mini" type="text" label="a"></wi-button>
              <wi-button size="mini" type="text" label="b"></wi-button>
            </wi-group>
            inside a paragraph.
          </p>
        </div>
      `,
      json: {
        component: 'wi-group',
        label: 'Field set',
        required: true,
        gap: '1',
      },
    },
    {
      title: 'Gap tokens',
      description:
        '<code>0 | 1 | 2 | 3 | 4</code> → 0 / 8 / 16 / 24 / 32px, resolved ' +
        'through project spacing tokens (default <code>2</code>). These numbers are not pixels or Tailwind spacing values.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-group gap="0">
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
          </wi-group>
          <wi-group gap="1">
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
          </wi-group>
          <wi-group gap="2">
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
          </wi-group>
          <wi-group gap="3">
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
          </wi-group>
          <wi-group gap="4">
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
          </wi-group>
        </div>
      `,
    },
    {
      title: 'direction',
      description:
        '<code>row | row-reverse | column | column-reverse</code> (default ' +
        '<code>row</code>).',
      html: `
        <div class="docs-row docs-row--wide" style="align-items: flex-start;">
          <wi-group direction="row" gap="1" label="row">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="row-reverse" gap="1" label="row-reverse">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="column" gap="1" label="column">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="column-reverse" gap="1" label="column-reverse">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
        </div>
      `,
    },
    {
      title: 'justify-content',
      description:
        '<code>start | end | center | space-between | space-around | ' +
        'space-evenly</code> along the main axis (needs room to work in, so the ' +
        'groups below are stretched).',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-group justify-content="start" gap="1">
            <wi-button size="small" type="minor" label="start"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify-content="end" gap="1">
            <wi-button size="small" type="minor" label="end"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify-content="center" gap="1">
            <wi-button size="small" type="minor" label="center"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify-content="space-between" gap="1">
            <wi-button size="small" type="minor" label="between"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify-content="space-around" gap="1">
            <wi-button size="small" type="minor" label="around"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify-content="space-evenly" gap="1">
            <wi-button size="small" type="minor" label="evenly"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
        </div>
      `,
    },
    {
      title: 'wrap',
      description:
        '<code>nowrap | wrap | wrap-reverse</code> (default <code>nowrap</code>). ' +
        'The groups are constrained to 220px so the behaviour is visible.',
      html: `
        <div class="docs-row docs-row--wide" style="align-items: flex-start;">
          <wi-group wrap="nowrap" gap="1" label="nowrap" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
          <wi-group wrap="wrap" gap="1" label="wrap" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
          <wi-group wrap="wrap-reverse" gap="1" label="wrap-reverse" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
        </div>
      `,
    },
    {
      title: 'Children',
      description:
        'Use children for composed markup — any element works, ' +
        'including native ones. This is the path the other demos use, and it ' +
        'keeps the snippet copy-pasteable.',
      html: `
        <wi-group label="Mixed content" gap="2">
          <button type="button">Native button</button>
          <a href="https://example.com">Native link</a>
          <wi-icon icon="e88e" size="small"></wi-icon>
          <wi-button type="minor" size="small" label="wi-button"></wi-button>
          <span>plain text</span>
        </wi-group>
      `,
    },
    {
      title: 'Grid layout',
      description: 'Arrange related children in equal-width columns with <code>layout="grid"</code>.',
      html: `
        <wi-group label="Features" layout="grid" columns="2" gap="2" style="width:100%">
          <span>Search</span><span>Filter</span><span>Export</span><span>Share</span>
        </wi-group>
      `,
      json: { component: 'wi-group', label: 'Features', layout: 'grid', columns: '2', gap: '2' },
    },
    {
      title: 'Events from grouped controls',
      description:
        '<code>wi-group</code> dispatches nothing itself, but every ' +
        '<code>wi-*</code> event from its children bubbles and is composed, so a ' +
        'single listener on an ancestor sees them all. Change a radio or click a ' +
        'button below.',
      html: `
        <wi-group label="Preferences" gap="3" direction="column">
          <wi-group gap="2">
            <wi-radio name="theme" value="light" checked>Light</wi-radio>
            <wi-radio name="theme" value="dark">Dark</wi-radio>
          </wi-group>
          <wi-group gap="1">
            <wi-button size="small" type="minor" value="reset" label="Reset"></wi-button>
            <wi-button size="small" type="major" value="apply" label="Apply"></wi-button>
          </wi-group>
        </wi-group>
      `,
      setup(root) {
        // `value` on wi-radio is property-only today (attribute: false).
        type Radio = HTMLElementTagNameMap['wi-radio'];
        const radios = root.querySelectorAll<Radio>('wi-radio');
        const values = ['light', 'dark'];
        radios.forEach((radio, index) => {
          radio.name = 'theme';
          radio.value = values[index] ?? `option-${index}`;
        });
      },
    },
  ],
};

export default wiGroupPage;
