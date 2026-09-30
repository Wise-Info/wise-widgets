# wi-button-group

`wi-button-group` is data-driven. Prefer `items` over manually authored children for generated UI.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | - | Group label. |
| `required` | `boolean` | `false` | Show required indicator on the label. |
| `inline` | `boolean` | `false` | Render the group inline. |
| `gap` | `WiGroupGap` | `'2'` | Gap between buttons. |
| `direction` | `WiGroupDirection` | `'row'` | Layout direction. |
| `justify` | `WiGroupJustify` | `'start'` | Justify content. |
| `wrap` | `WiGroupWrap` | `'wrap'` | Wrap behaviour. |
| `items` | `WiButtonGroupItem[]` | `[]` | Button item props array. |
| `itemsProps` | `Partial<WiButtonProps>` | `{}` | Shared props applied to every button. |
| `whole` | `boolean` | `false` | Fuse buttons into a segmented control (gap becomes 0). |
| `disabled` | `boolean` | `false` | Disable all buttons in the group. |

## Agent Example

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
