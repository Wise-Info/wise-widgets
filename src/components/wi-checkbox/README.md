# wi-checkbox

`wi-checkbox` renders one native `<input type="checkbox">` wrapped in a label.

Use it for a standalone boolean choice, or as one option inside `wi-checkbox-group`. Do not use it for single-choice selection; use `wi-radio-group` for that.

Label content is chosen in this order: the default slot, then `label`, then `value`.

`indeterminate` is applied as a DOM property on the native input (checkboxes have no HTML `indeterminate` attribute), separately from `checked`. `readOnly` blocks changes and sets `aria-readonly`; checkboxes have no native `readonly`, so `disabled` is never derived from it.

## Events

| Event | Detail |
| --- | --- |
| `wi-value-change` | `{ name?, value?, checked }` |

## Agent Example

```json
{
  "component": "wi-checkbox",
  "name": "terms",
  "label": "I agree to the terms",
  "value": "agreed",
  "required": true
}
```

Invalid input still renders safely, e.g. an unknown `size` falls back to `middle`:

```json
{
  "component": "wi-checkbox",
  "label": "Bad size",
  "size": "huge"
}
```
