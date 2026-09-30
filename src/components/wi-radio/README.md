# wi-radio

`wi-radio` renders one native radio input wrapped in a label.

## Props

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

## Events

| Event | Detail |
| --- | --- |
| `wi-value-change` | `{ name?, value, label? }` |

## Agent Example

```json
{
  "component": "wi-radio",
  "name": "plan",
  "label": "Pro",
  "value": "pro"
}
```
