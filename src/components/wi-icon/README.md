# `wi-icon`

`wi-icon` renders a Google Material Symbols icon from a four-digit hexadecimal
code point. It is a lightweight visual primitive for buttons, tags,
notifications, headings, and inline text.

This release intentionally supports the font-icon path only. SVG sprite support
and icon-name maps can be added later without changing the core accessibility
model.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-icon';
```

```html
<wi-icon icon="e88a" label="Home" decorative="false"></wi-icon>
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## Usage

```html
<wi-icon icon="e88a" label="Home" decorative="false"></wi-icon>
```

Decorative icon:

```html
<wi-icon icon="e5ca"></wi-icon>
```

JavaScript property usage:

```ts
const icon = document.querySelector('wi-icon');
icon.icon = 'e88a';
icon.decorative = false;
icon.label = 'Home';
```

## When To Use

- Use inside other `wi-*` components as a compact visual signal.
- Use next to text when the text already carries the action or state meaning.
- Use as a semantic standalone image only when `decorative=false` and `label`
  is provided.

## When Not To Use

- Do not use `wi-icon` as a clickable control. Use `wi-button icon-only`
  instead.
- Do not pass icon names, raw SVG, HTML strings, URLs, or JavaScript handlers.
- Do not use arbitrary color or size strings in agent-generated UI.

## Props

| Prop | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | `type` | `'font'` | `'font'` | Render mode. This release supports font icons only. |
| `icon` | `icon` | `string` | `'e88a'` | Four-digit hexadecimal Material Symbols code point. |
| `label` | `label` | `string` | `undefined` | Accessible name and title text. |
| `decorative` | `decorative` | `boolean` | `true` | Hides the icon from assistive technology when true. |
| `size` | `size` | `'inherit' \| 'micro' \| 'mini' \| 'small' \| 'middle' \| 'large' \| 'extra' \| 'macro' \| number` | `'middle'` | Tokenized icon size or integer pixel size from `8` to `128`. |
| `weight` | `weight` | common CSS weight name \| number | `'200'` | CSS common font-weight name or integer font variation weight from `100` to `700`. Numeric strings are accepted as HTML attributes. |

Size token mapping:

| Token | Pixels |
| --- | --- |
| `inherit` | `1em` |
| `micro` | `12px` |
| `mini` | `14px` |
| `small` | `16px` |
| `middle` | `24px` |
| `large` | `32px` |
| `extra` | `48px` |
| `macro` | `64px` |

CSS variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--wi-icon-size` | from `size` prop | Override rendered icon size with a CSS length. |
| `--wi-icon-weight` | `200` | Override Material Symbols font variation weight. |
| `--wi-icon-color` | `currentColor` | Override icon color. |

Weight text mapping:

| Text | Resolved weight |
| --- | --- |
| `thin` / `hairline` | `100` |
| `extra-light` / `ultra-light` | `200` |
| `light` | `300` |
| `normal` | `400` |
| `regular` | `400` |
| `medium` | `500` |
| `semi-bold` / `demi-bold` / `semibold` / `demibold` | `600` |
| `bold` | `700` |

## Accessibility

By default `wi-icon` is decorative and renders `aria-hidden="true"`. For a
semantic icon, set `decorative="false"` and provide `label`.

```html
<wi-icon icon="e88a" decorative="false" label="Home"></wi-icon>
```

When `decorative=false` is used without a `label`, the normalizer falls back to
decorative mode so assistive technology does not encounter an unnamed image.

The component also applies `title` when `label` is provided.

## AI Agent Guidance

Agent-generated UI should use the schema and normalizer exports instead of
guessing DOM behavior:

- `types.ts` exports `WiIconProps`, `WiIconPropEnum`, and defaults.
- `schema.ts` exports `wiIconSchema`.
- `normalize.ts` exports `normalizeWiIconProps`.

Agent-safe JSON example:

```json
{
  "component": "wi-icon",
  "props": {
    "icon": "e88a",
    "decorative": false,
    "label": "Home",
    "size": "middle",
    "weight": "normal"
  }
}
```

Invalid example:

```json
{
  "component": "wi-icon",
  "props": {
    "icon": "home",
    "style": "color: red",
    "onclick": "alert(1)"
  }
}
```

Use a host-approved icon map in a future layer if agents need semantic names
such as `"home"` or `"close"`. The current component contract accepts only the
resolved code point.

<!-- component-docs-source: sha256:ae62afdbb7bfb03705cc745be2d01c57841c48838bec4b8f3f04f328764bdaaa -->
