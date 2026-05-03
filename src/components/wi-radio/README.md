# wi-radio

`wi-radio` renders one native radio input wrapped in a label. `wi-radio-group` renders a single-choice option set from `items`.

Use `wi-radio-group` for generated forms and settings. Use `button` mode when the selection should look like segmented buttons.

## wi-radio Props

| Prop | Type | Default |
| --- | --- | --- |
| `name` | `string` | - |
| `label` | `string \| number` | - |
| `value` | `string \| number \| boolean` | `label` |
| `checked` | `boolean` | `false` |
| `required` | `boolean` | `false` |
| `readOnly` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `size` | `mini \| small \| middle \| large \| extra` | `middle` |
| `usage` | `normal \| safe \| notice \| caution \| danger` | `normal` |
| `icon` | `string \| WiIconProps` | - |

## wi-radio-group Props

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
