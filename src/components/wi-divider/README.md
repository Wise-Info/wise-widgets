# wi-divider

A visual separator line with an optional label. Use to divide content sections or items within a page. For flex-based spacing containers, use `wi-flex` or `wi-group` instead.

**Vertical dividers** work inline inside a flex row — set `direction="vertical"`.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-divider';
```

```html
<wi-divider label="Details"></wi-divider>
<wi-divider thickness="bold" usage="muted"></wi-divider>
```

`thickness` accepts `thin` (default), `bold`, or `heavy`. These values use the
global `--border-width-thin`, `--border-width-bold`, and `--border-width-heavy`
tokens in both orientations. Override `--divider-width` for one divider.
`usage="normal"` and `usage="muted"` use the theme's `--color-border` and
`--color-border-muted` respectively; `--divider-color` overrides either.

The JSON examples below, where present, illustrate data; they are not executable HTML.

## When to use

- Separating sections in a page or card
- Dividing items in a toolbar or menu
- Adding visual breaks between blocks of content

## When NOT to use

- For spacing between items — use `wi-flex` with a `gap` prop
- For semantic grouping — use `wi-flex` or `wi-group`

## Usage (agent JSON)

```json
{ "wi-divider": { "label": "Section", "labelPosition": "center", "direction": "horizontal", "lineStyle": "solid", "thickness": "thin", "spacing": "2", "usage": "normal" } }
```

## Invalid input example

```json
{ "wi-divider": { "direction": "diagonal", "spacing": "999" } }
```

`direction` falls back to `"horizontal"`; `spacing` falls back to `"2"`. Both produce warning issues.
## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.

<!-- component-docs-source: sha256:87b2940d7177b6771660165938057051ec2d0ee2d261a5a69b8ea05f76f9d17f -->
