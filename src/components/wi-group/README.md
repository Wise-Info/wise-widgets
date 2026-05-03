# wi-group

`wi-group` is a constrained layout primitive for related controls.

It owns label and flex layout props (`gap`, `direction`, `justify`, `wrap`) and can render a small `items` array for simple generated UI. Specialized collections such as `wi-button-group` and `wi-radio-group` should be preferred when every item is the same component type.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | - |
| `required` | `boolean` | `false` |
| `inline` | `boolean` | `false` |
| `gap` | `0 \| 1 \| 2 \| 3 \| 4 \| no \| xs \| sm \| md \| lg \| xl` | `1` |
| `direction` | `row \| row-reverse \| column \| column-reverse` | `row` |
| `justify` | `start \| end \| center \| space-between \| space-around \| space-evenly` | `start` |
| `wrap` | `nowrap \| wrap \| wrap-reverse` | `wrap` |
| `items` | `WiGroupItem[]` | `[]` |

## Agent Example

```json
{
  "component": "wi-group",
  "label": "Tools",
  "gap": "2",
  "items": [
    { "kind": "text", "label": "Status" },
    { "kind": "icon", "props": { "icon": "e88a" } },
    { "kind": "button", "props": { "label": "Open", "type": "minor" } }
  ]
}
```

Slots are supported as a human-authored escape hatch, not the primary generated UI contract.
