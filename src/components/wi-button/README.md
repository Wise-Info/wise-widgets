# wi-button

`wi-button` renders a native `<button>` or `<a>` with Wise Widgets button styling.

Use it for explicit actions, navigation links, icon buttons, and action groups. Do not use it for radio-style single selection; use `wi-radio-group` button mode for that.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-button';
```

```html
<wi-button label="Save" type="major"></wi-button>
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Button text and icon-only accessible label. |
| `value` | `string` | - | Included in `wi-button-click.detail`. |
| `element` | `button \| a` | `button` | `href` also renders an anchor. |
| `href` / `target` | `string` | - / `_self` | Link mode. |
| `type` | `text \| minor \| major \| reset \| button \| submit` | `button` | Visual type; `submit/reset` also affect native type. |
| `shape` | `rectangle \| rounded \| capsule \| line` | `rounded` | Tokenized shape. |
| `size` | `micro \| mini \| small \| middle \| large \| extra \| macro` | `middle` | Tokenized size. |
| `usage` | `normal \| muted \| safe \| notice \| caution \| danger` | `normal` | Semantic intent. |
| `state` | `default \| inactive \| active \| running \| disabled \| error` | `default` | Visual state; `disabled` disables interaction. |
| `icon` | `string \| WiIconProps` | - | Material Symbols code point or icon props. |
| `iconPosition` | `start \| end` | `start` | Icon placement. |
| `iconOnly` | `boolean` | `false` | Requires `label` for accessibility. |

## Events

| Event | Detail |
| --- | --- |
| `wi-button-click` | `{ label, value?, href? }` |

Inline event-handler strings are intentionally not parsed. Host apps should listen for DOM events.

## Agent Example

```json
{
  "component": "wi-button",
  "label": "Approve",
  "value": "approve",
  "type": "major",
  "usage": "safe",
  "icon": "e876"
}
```

## wi-button-group

`wi-button-group` is data-driven. Prefer `items` over manually authored children for generated UI.

```json
{
  "component": "wi-button-group",
  "itemsProps": { "size": "small", "type": "minor" },
  "items": [
    { "label": "Cancel" },
    { "label": "Save", "type": "major", "usage": "safe" }
  ]
}
```

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.

<!-- component-docs-source: sha256:7841ce3cc39ae05baf1f6416b449a7c78883171143a1824177dd740eb42770d4 -->
