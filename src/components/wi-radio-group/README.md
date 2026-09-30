# wi-radio-group

`wi-radio-group` renders a single-choice option set from `items`. Use `button` mode when the selection should look like segmented buttons.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` / `name` | `string` | - |
| `value` | `string \| number \| boolean` | - |
| `items` | `WiRadioGroupItem[]` | `[]` |
| `itemsProps` | `Partial<WiRadioProps>` | `{}` |
| `button` | `boolean \| { shape?, size? }` | `false` |
| `whole` | `boolean` | `false` |
| `required` / `readOnly` / `disabled` | `boolean` | `false` |
| `error` / `prompt` | `boolean` / `string` | `false` / - |
| `gap` | `WiGroupGap` | `'2'` |
| `direction` | `WiGroupDirection` | `'row'` |
| `justify` | `WiGroupJustify` | `'start'` |
| `wrap` | `WiGroupWrap` | `'wrap'` |

## Events

| Event | Detail |
| --- | --- |
| `wi-value-change` | `{ name?, value, label? }` |

## Agent Example

```json
{
  "component": "wi-radio-group",
  "label": "Plan",
  "name": "plan",
  "value": "pro",
  "items": [
    { "label": "Basic", "value": "basic" },
    { "label": "Pro", "value": "pro" }
  ]
}
```

Invalid enum values fall back to defaults. Duplicate option values warn in development but still render deterministically.
