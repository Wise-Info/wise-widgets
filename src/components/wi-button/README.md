# wi-button

`wi-button` renders a native `<button>` or `<a>` with Wise Widgets button styling.

Use it for explicit actions, navigation links, icon buttons, and action groups. Do not use it for radio-style single selection; use `wi-radio-group` button mode for that.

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
