# wi-checkbox-group

`wi-checkbox-group` renders a multi-choice option set from `options`, each a `wi-checkbox`. Use `button` mode when the selection should look like segmented buttons, and `selectAll` to add a leading "select all" checkbox.

Option identity is `option.value`, falling back to `option.label`. `optionsProps` is merged first, then each option's own props, then the group's `readOnly`/`disabled` are OR-ed in (an individually disabled option stays disabled even if the group is not). The group's `required` is *not* pushed onto every option (that would require every box to be ticked); it is exposed as `aria-required` on the group instead.

The select-all checkbox is checked when every option is selected and indeterminate when only some are; checking it selects all *non-disabled* options, unchecking it clears the value.

## Events

| Event | Detail |
| --- | --- |
| `wi-value-change` | `{ name?, value }` (value is the full selected array) |

## Agent Example

```json
{
  "component": "wi-checkbox-group",
  "label": "Notifications",
  "name": "notifications",
  "value": ["email"],
  "selectAll": true,
  "options": [
    { "label": "Email", "value": "email" },
    { "label": "SMS", "value": "sms" },
    { "label": "Push", "value": "push", "disabled": true }
  ]
}
```

Invalid input still renders safely, e.g. a non-array `value` falls back to `[]` and an unknown option value is kept but reported as an issue:

```json
{
  "component": "wi-checkbox-group",
  "label": "Bad value",
  "options": [{ "label": "A", "value": "a" }],
  "value": ["not-an-option"]
}
```
