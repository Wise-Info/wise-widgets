import type { DocPage } from './types.js';

/**
 * General → wi-icon.
 *
 * Derived from src/components/wi-icon/README.md: font-only Material Symbols
 * rendering, tokenized size/weight, decorative by default.
 */
export const wiIconPage: DocPage = {
  id: 'wi-icon',
  title: 'wi-icon',
  category: 'General',
  status: 'stable',
  summary:
    'Renders a Google Material Symbols glyph from a four-digit hexadecimal code ' +
    'point. It is a visual primitive for buttons, radios, groups, tags and ' +
    'inline text — never a clickable control (use wi-button icon-only for that). ' +
    'This release supports the font path only; no SVG sprites, no icon-name map.',
  examples: [
    {
      title: 'Code points',
      description:
        '<code>icon</code> is the Material Symbols code point as four hex ' +
        'digits. Names (<code>"home"</code>), URLs and raw SVG are rejected and ' +
        'fall back to the default glyph.',
      html: `
        <div class="docs-row docs-row--tight">
          <span class="docs-cell"><wi-icon icon="e88a"></wi-icon><code class="docs-caption">e88a · home</code></span>
          <span class="docs-cell"><wi-icon icon="e5ca"></wi-icon><code class="docs-caption">e5ca · check</code></span>
          <span class="docs-cell"><wi-icon icon="e5cd"></wi-icon><code class="docs-caption">e5cd · close</code></span>
          <span class="docs-cell"><wi-icon icon="e8b6"></wi-icon><code class="docs-caption">e8b6 · search</code></span>
          <span class="docs-cell"><wi-icon icon="e8b8"></wi-icon><code class="docs-caption">e8b8 · settings</code></span>
          <span class="docs-cell"><wi-icon icon="e161"></wi-icon><code class="docs-caption">e161 · save</code></span>
          <span class="docs-cell"><wi-icon icon="e872"></wi-icon><code class="docs-caption">e872 · delete</code></span>
          <span class="docs-cell"><wi-icon icon="e145"></wi-icon><code class="docs-caption">e145 · add</code></span>
          <span class="docs-cell"><wi-icon icon="e87d"></wi-icon><code class="docs-caption">e87d · favorite</code></span>
          <span class="docs-cell"><wi-icon icon="e838"></wi-icon><code class="docs-caption">e838 · star</code></span>
          <span class="docs-cell"><wi-icon icon="e5c4"></wi-icon><code class="docs-caption">e5c4 · arrow_back</code></span>
          <span class="docs-cell"><wi-icon icon="e5d2"></wi-icon><code class="docs-caption">e5d2 · menu</code></span>
        </div>
      `,
      json: { component: 'wi-icon', props: { icon: 'e88a' } },
    },
    {
      title: 'size',
      description:
        'Token values map to the 8px scale (<code>micro</code> 12px … ' +
        '<code>macro</code> 64px), <code>inherit</code> follows the surrounding ' +
        'font size, and any integer from <code>8</code> to <code>128</code> is ' +
        'accepted as pixels (it sets <code>--wi-icon-size</code> on the host).',
      html: `
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon icon="e88a" size="inherit"></wi-icon><code class="docs-caption">inherit · 1em</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="micro"></wi-icon><code class="docs-caption">micro · 12</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="mini"></wi-icon><code class="docs-caption">mini · 14</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="small"></wi-icon><code class="docs-caption">small · 16</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="middle"></wi-icon><code class="docs-caption">middle · 24</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="large"></wi-icon><code class="docs-caption">large · 32</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="extra"></wi-icon><code class="docs-caption">extra · 48</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="macro"></wi-icon><code class="docs-caption">macro · 64</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="80"></wi-icon><code class="docs-caption">80 · numeric</code></span>
        </div>
      `,
      json: { component: 'wi-icon', props: { icon: 'e88a', size: 'large' } },
    },
    {
      title: 'weight',
      description:
        'Material Symbols is a variable font: <code>weight</code> accepts the ' +
        'common CSS names (<code>thin</code> … <code>bold</code>) or an integer ' +
        'from <code>100</code> to <code>700</code>. Default is <code>200</code>.',
      html: `
        <div class="docs-row docs-row--tight">
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="100"></wi-icon><code class="docs-caption">100 · thin</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="200"></wi-icon><code class="docs-caption">200 · extra-light</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="300"></wi-icon><code class="docs-caption">300 · light</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="normal"></wi-icon><code class="docs-caption">normal · 400</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="medium"></wi-icon><code class="docs-caption">medium · 500</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="semi-bold"></wi-icon><code class="docs-caption">semi-bold · 600</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="bold"></wi-icon><code class="docs-caption">bold · 700</code></span>
        </div>
      `,
      json: {
        component: 'wi-icon',
        props: { icon: 'e87d', size: 'extra', weight: 'bold' },
      },
    },
    {
      title: 'Decorative vs semantic',
      description:
        'Icons are decorative by default (<code>aria-hidden="true"</code>). For a ' +
        'standalone meaningful icon set <code>decorative="false"</code> and give ' +
        'it a <code>label</code>; without a label the normalizer falls back to ' +
        'decorative so assistive tech never meets an unnamed image. ' +
        '<code>label</code> also becomes <code>title</code>.',
      html: `
        <div class="docs-col">
          <div class="docs-row">
            <wi-icon icon="e5ca" size="small"></wi-icon>
            <span>Decorative check next to text that already carries the meaning</span>
          </div>
          <div class="docs-row">
            <wi-icon icon="e88a" size="large" decorative="false" label="Home"></wi-icon>
            <span class="docs-caption">decorative="false" + label → role="img"</span>
          </div>
          <div class="docs-row">
            <wi-icon icon="e88a" size="large" decorative="false"></wi-icon>
            <span class="docs-caption">decorative="false" without label → falls back to decorative</span>
          </div>
        </div>
      `,
      json: {
        component: 'wi-icon',
        props: {
          icon: 'e88a',
          decorative: false,
          label: 'Home',
          size: 'middle',
          weight: 'normal',
        },
      },
    },
    {
      title: 'Invalid input fallbacks',
      description:
        'Every prop is normalized: unknown code points, non-hex strings and ' +
        'out-of-range sizes/weights fall back to the default instead of throwing. ' +
        'Nothing here is clickable and nothing is parsed as HTML.',
      html: `
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon icon="home" size="large"></wi-icon><code class="docs-caption">icon="home"</code></span>
          <span class="docs-cell"><wi-icon icon="zzzz" size="large"></wi-icon><code class="docs-caption">icon="zzzz"</code></span>
          <span class="docs-cell"><wi-icon icon="1f600" size="large"></wi-icon><code class="docs-caption">icon="1f600"</code></span>
          <span class="docs-cell"><wi-icon icon="" size="large"></wi-icon><code class="docs-caption">icon=""</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="huge"></wi-icon><code class="docs-caption">size="huge"</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="4000"></wi-icon><code class="docs-caption">size="4000"</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="large" weight="900"></wi-icon><code class="docs-caption">weight="900"</code></span>
        </div>
      `,
      json: {
        note: 'Rejected by the schema; the component falls back to defaults instead of rendering it.',
        component: 'wi-icon',
        props: { icon: 'home', style: 'color: red', onclick: 'alert(1)' },
      },
    },
    {
      title: 'CSS variables',
      description:
        '<code>--wi-icon-size</code>, <code>--wi-icon-weight</code> and ' +
        '<code>--wi-icon-color</code> (defaults to <code>currentColor</code>) can ' +
        'be overridden from the outside, e.g. by a parent theme.',
      html: `
        <div class="docs-row docs-row--tight">
          <wi-icon icon="e838" style="--wi-icon-size: 40px;"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-weight: 700;"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-color: var(--color-caution);"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-color: var(--color-major); --wi-icon-weight: 300;"></wi-icon>
          <span style="color: var(--color-notice); font-size: 20px;">
            inherits currentColor + 1em: <wi-icon icon="e88e" size="inherit"></wi-icon>
          </span>
        </div>
      `,
    },
    {
      title: 'Property API',
      description:
        'From JavaScript the props accept real numbers, not just strings: ' +
        '<code>size = 56</code>, <code>weight = 600</code>. The ' +
        '<code>setup</code> hook below is the same thing the docs do for every ' +
        'property-only demo.',
      html: `
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon id="prop-size" icon="e87d"></wi-icon><code class="docs-caption">size = 56</code></span>
          <span class="docs-cell"><wi-icon id="prop-weight" icon="e87d" size="extra"></wi-icon><code class="docs-caption">weight = 600</code></span>
          <span class="docs-cell"><wi-icon id="prop-both" icon="e87d"></wi-icon><code class="docs-caption">both</code></span>
        </div>
      `,
      setup(root) {
        type Icon = HTMLElementTagNameMap['wi-icon'];
        const size = root.querySelector<Icon>('#prop-size');
        if (size) {
          size.size = 56;
          size.weight = '100';
        }
        const weight = root.querySelector<Icon>('#prop-weight');
        if (weight) weight.weight = 600;
        const both = root.querySelector<Icon>('#prop-both');
        if (both) {
          both.size = 40;
          both.weight = 700;
          both.label = 'Favourite';
          both.decorative = false;
        }
      },
      json: {
        component: 'wi-icon',
        props: {
          icon: 'e87d',
          size: 56,
          weight: 600,
          decorative: false,
          label: 'Favourite',
        },
      },
    },
    {
      title: 'Composition',
      description:
        'Icons are meant to live inside other components. <code>wi-button</code> ' +
        'and <code>wi-radio</code> take <code>icon</code> as a code point or a ' +
        '<code>WiIconProps</code> object; <code>wi-group</code> items accept ' +
        '<code>kind: "icon"</code>.',
      html: `
        <div class="docs-col">
          <div class="docs-row">
            <wi-button icon="e88a" type="minor" label="Home"></wi-button>
            <wi-button icon="e5ca" type="major" usage="safe" label="Save"></wi-button>
            <wi-button icon="e872" icon-only label="Delete" type="minor" usage="danger"></wi-button>
            <wi-button state="running" type="minor" label="Running uses e863"></wi-button>
          </div>
          <div class="docs-row">
            <wi-radio name="icon-radio" icon="e838">Starred</wi-radio>
            <wi-radio name="icon-radio" icon="e87d" checked>Favourite</wi-radio>
          </div>
        </div>
      `,
      json: {
        component: 'wi-button',
        label: 'Save',
        type: 'major',
        usage: 'safe',
        icon: { icon: 'e5ca', weight: 'bold' },
      },
    },
  ],
};

export default wiIconPage;
