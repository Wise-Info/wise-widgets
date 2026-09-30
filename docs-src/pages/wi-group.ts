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
    'A constrained layout primitive for related controls: it owns the label and ' +
    'the flex props (gap, direction, justify, wrap) and can render a small items ' +
    'array. Prefer the specialized collections — wi-button-group, ' +
    'wi-radio-group — when every child is the same component type.',
  examples: [
    {
      title: 'items (mixed kinds)',
      description:
        '<code>items</code> accepts four kinds: <code>text</code> (a span), ' +
        '<code>icon</code>, <code>button</code> and <code>radio</code>. It is a ' +
        'property (<code>attribute: false</code>), hence the <code>setup</code> ' +
        'hook. Click the radio or the button to see events bubble out of the ' +
        'group.',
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
      title: 'label, required and inline',
      description:
        '<code>label</code> renders a caption and becomes the ' +
        '<code>aria-label</code> of the inner <code>role="group"</code> div; ' +
        '<code>required</code> flags it; <code>inline</code> makes the host ' +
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
      title: 'gap',
      description:
        '<code>0 | 1 | 2 | 3 | 4</code> → 0 / 8 / 16 / 24 / 32px, resolved ' +
        'through <code>--wi-group-gap</code> (default <code>1</code>).',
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
      title: 'justify',
      description:
        '<code>start | end | center | space-between | space-around | ' +
        'space-evenly</code> along the main axis (needs room to work in, so the ' +
        'groups below are stretched).',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-group justify="start" gap="1">
            <wi-button size="small" type="minor" label="start"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="end" gap="1">
            <wi-button size="small" type="minor" label="end"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="center" gap="1">
            <wi-button size="small" type="minor" label="center"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-between" gap="1">
            <wi-button size="small" type="minor" label="between"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-around" gap="1">
            <wi-button size="small" type="minor" label="around"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-evenly" gap="1">
            <wi-button size="small" type="minor" label="evenly"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
        </div>
      `,
    },
    {
      title: 'wrap',
      description:
        '<code>nowrap | wrap | wrap-reverse</code> (default <code>wrap</code>). ' +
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
      title: 'Slot escape hatch',
      description:
        'Slots are supported for human-authored markup — any element works, ' +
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
