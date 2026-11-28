import type { DocPage } from './types.js';

/**
 * General → wi-button.
 *
 * Examples are derived from src/components/wi-button/README.md (props, events,
 * agent JSON) plus the stories in stories/components/wi-button.
 */
export const wiButtonPage: DocPage = {
  id: 'wi-button',
  title: 'wi-button',
  category: 'General',
  status: 'stable',
  summary:
    'A native <button> or <a> with Wise Widgets styling. Use it for explicit ' +
    'actions and navigation links — not for single-choice selection, which is ' +
    'wi-radio-group in button mode. Every visual axis is a token: type, shape, ' +
    'size, usage, state.',
  examples: [
    {
      title: 'Label, slot content and tooltip',
      description:
        'The <code>label</code> prop is the default text. If you put content in ' +
        'the default slot, that content wins and <code>label</code> becomes the ' +
        '<code>title</code> tooltip (and <code>aria-label</code> when ' +
        '<code>icon-only</code>).',
      html: `
        <div class="docs-row">
          <wi-button label="Label prop"></wi-button>
          <wi-button>Slot content</wi-button>
          <wi-button label="I am the tooltip">Hover me</wi-button>
        </div>
      `,
      json: {
        component: 'wi-button',
        label: 'Approve',
        value: 'approve',
      },
    },
    {
      title: 'Click event',
      description:
        'Click a button: <code>wi-button-click</code> bubbles and is composed, ' +
        'so a host app can listen on any ancestor. The detail is ' +
        '<code>{ label, value?, href? }</code> — watch the event log below. ' +
        'Inline <code>onclick="…"</code> strings are intentionally not parsed.',
      html: `
        <div class="docs-row">
          <wi-button label="Approve" value="approve" type="major" usage="safe"></wi-button>
          <wi-button label="Reject" value="reject" type="minor" usage="danger"></wi-button>
          <wi-button label="No value" type="text"></wi-button>
        </div>
      `,
      json: {
        component: 'wi-button',
        label: 'Approve',
        value: 'approve',
        type: 'major',
        usage: 'safe',
      },
    },
    {
      title: 'type',
      description:
        '<code>text | minor | major | reset | button | submit</code>. ' +
        '<code>major</code> is the primary action; <code>submit</code> and ' +
        '<code>reset</code> also set the native button type inside a form.',
      html: `
        <div class="docs-row">
          <wi-button type="text" label="text"></wi-button>
          <wi-button type="minor" label="minor"></wi-button>
          <wi-button type="major" label="major"></wi-button>
          <wi-button type="reset" label="reset"></wi-button>
          <wi-button type="button" label="button"></wi-button>
          <wi-button type="submit" label="submit"></wi-button>
        </div>
      `,
      json: { component: 'wi-button', label: 'Save', type: 'major' },
    },
    {
      title: 'size',
      description:
        '<code>micro | mini | small | middle | large | extra | macro</code>. ' +
        'The size token resolves to <code>--size</code> from ' +
        '<code>src/styles/sizes.scss</code> (8px base) and drives height, ' +
        'padding and font size. <code>micro</code> hides the icon and drops the ' +
        'background entirely.',
      html: `
        <div class="docs-row" style="align-items: flex-end;">
          <wi-button size="micro" type="minor" label="micro"></wi-button>
          <wi-button size="mini" type="minor" label="mini"></wi-button>
          <wi-button size="small" type="minor" label="small"></wi-button>
          <wi-button size="middle" type="major" label="middle"></wi-button>
          <wi-button size="large" type="major" label="large"></wi-button>
          <wi-button size="extra" type="major" label="extra"></wi-button>
          <wi-button size="macro" type="major" label="macro"></wi-button>
        </div>
      `,
    },
    {
      title: 'shape',
      description:
        '<code>rectangle | rounded | capsule | line</code> — corner token only, ' +
        'independent of type and size.',
      html: `
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" shape="rectangle" label="rectangle"></wi-button>
            <wi-button type="minor" shape="rounded" label="rounded"></wi-button>
            <wi-button type="minor" shape="capsule" label="capsule"></wi-button>
            <wi-button type="minor" shape="line" label="line"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" shape="rectangle" label="rectangle"></wi-button>
            <wi-button type="major" shape="rounded" label="rounded"></wi-button>
            <wi-button type="major" shape="capsule" label="capsule"></wi-button>
            <wi-button type="major" shape="line" label="line"></wi-button>
          </div>
        </div>
      `,
    },
    {
      title: 'usage',
      description:
        'Semantic intent, not feedback: <code>normal | muted | safe | notice | ' +
        'caution | danger</code> ("this action is safe", not "it succeeded").',
      html: `
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" usage="muted" label="muted"></wi-button>
            <wi-button type="minor" usage="normal" label="normal"></wi-button>
            <wi-button type="minor" usage="safe" label="safe"></wi-button>
            <wi-button type="minor" usage="notice" label="notice"></wi-button>
            <wi-button type="minor" usage="caution" label="caution"></wi-button>
            <wi-button type="minor" usage="danger" label="danger"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" usage="muted" label="muted"></wi-button>
            <wi-button type="major" usage="normal" label="normal"></wi-button>
            <wi-button type="major" usage="safe" label="safe"></wi-button>
            <wi-button type="major" usage="notice" label="notice"></wi-button>
            <wi-button type="major" usage="caution" label="caution"></wi-button>
            <wi-button type="major" usage="danger" label="danger"></wi-button>
          </div>
        </div>
      `,
    },
    {
      title: 'state and disabled',
      description:
        '<code>default | inactive | active | running | disabled | error</code>. ' +
        '<code>running</code> swaps in a spinner glyph and a wait cursor; ' +
        '<code>state="disabled"</code> and the <code>disabled</code> attribute ' +
        'both block interaction (the click handler stops propagation, so no event ' +
        'reaches the log). Note: <code>error</code> is accepted but has no ' +
        'dedicated styling yet.',
      html: `
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" state="inactive" label="inactive"></wi-button>
            <wi-button type="minor" state="default" label="default"></wi-button>
            <wi-button type="minor" state="active" label="active"></wi-button>
            <wi-button type="minor" state="running" label="running"></wi-button>
            <wi-button type="minor" state="disabled" label="state disabled"></wi-button>
            <wi-button type="minor" state="error" label="error"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" state="inactive" label="inactive"></wi-button>
            <wi-button type="major" state="running" label="running"></wi-button>
            <wi-button type="major" disabled label="disabled attr"></wi-button>
            <wi-button type="major" usage="danger" disabled label="danger + disabled"></wi-button>
          </div>
        </div>
      `,
    },
    {
      title: 'icon (code point, position, icon-only, object props)',
      description:
        '<code>icon</code> takes a four-digit Material Symbols code point as an ' +
        'attribute, or a full <code>WiIconProps</code> object as a property ' +
        '(that is what the <code>setup</code> hook below does). ' +
        '<code>icon-only</code> hides the label but still requires it as the ' +
        'accessible name.',
      html: `
        <div class="docs-row">
          <wi-button icon="e161" type="major" usage="safe" label="Save"></wi-button>
          <wi-button icon="e5c4" type="minor" label="Back"></wi-button>
          <wi-button icon="e5c8" icon-position="end" type="minor" label="Next"></wi-button>
          <wi-button icon="e872" icon-only label="Delete" type="minor" usage="danger"></wi-button>
          <wi-button id="icon-object" type="minor" label="Object icon props"></wi-button>
          <wi-button id="icon-object-end" icon-position="end" type="major" label="Bold icon at end"></wi-button>
        </div>
      `,
      setup(root) {
        // `icon` also accepts a WiIconProps object — property only.
        type Button = HTMLElementTagNameMap['wi-button'];
        const start = root.querySelector<Button>('#icon-object');
        if (start) start.icon = { icon: 'e8b8', size: 'large', weight: '300' };

        const end = root.querySelector<Button>('#icon-object-end');
        if (end) end.icon = { icon: 'e163', weight: 'bold' };
      },
      json: {
        component: 'wi-button',
        label: 'Save',
        type: 'major',
        usage: 'safe',
        icon: 'e161',
        iconPosition: 'start',
      },
    },
    {
      title: 'block, text-transform and CSS variables',
      description:
        '<code>block</code> stretches to the container. Labels are UPPERCASE by ' +
        'default; <code>text-transform</code> overrides that. ' +
        '<code>--button-color</code>, <code>--size</code> and ' +
        '<code>--border-radius</code> are the documented escape hatches.',
      html: `
        <div class="docs-col docs-col--stretch">
          <wi-button block type="major" label="block button"></wi-button>
          <div class="docs-row">
            <wi-button type="minor" text-transform="none" label="text-transform none"></wi-button>
            <wi-button type="minor" text-transform="capitalize" label="capitalize me"></wi-button>
            <wi-button type="minor" text-transform="uppercase" label="uppercase"></wi-button>
            <wi-button
              type="major"
              label="--button-color"
              style="--button-color: var(--color-major); --size: var(--size-5); --border-radius: 14px;"></wi-button>
          </div>
        </div>
      `,
    },
    {
      title: 'Link mode',
      description:
        'Set <code>href</code> (or <code>element="a"</code>) and the component ' +
        'renders an anchor. A disabled link drops its <code>href</code> and ' +
        'exposes <code>aria-disabled</code> instead of pretending to navigate. ' +
        'The click detail carries <code>href</code>.',
      html: `
        <div class="docs-row">
          <wi-button href="https://example.com" target="_blank" type="minor" label="Open example.com"></wi-button>
          <wi-button element="a" href="#/wi-icon" type="major" label="Go to wi-icon"></wi-button>
          <wi-button href="https://example.com" type="minor" disabled label="Disabled link"></wi-button>
        </div>
      `,
      json: {
        component: 'wi-button',
        label: 'Documentation',
        element: 'a',
        href: 'https://example.com',
        target: '_blank',
      },
    },
  ],
};

export default wiButtonPage;
