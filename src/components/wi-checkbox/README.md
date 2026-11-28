# wi-checkbox

`wi-checkbox` renders one native `<input type="checkbox">` wrapped in a label.

Use it for a standalone boolean choice, or as one option inside `wi-checkbox-group`. Do not use it for single-choice selection; use `wi-radio-group` for that.

Label content is chosen in this order: the default slot, then `label`, then `value`.

`indeterminate` is applied as a DOM property on the native input (checkboxes have no HTML `indeterminate` attribute), separately from `checked`. `readOnly` blocks changes and sets `aria-readonly`; checkboxes have no native `readonly`, so `disabled` is never derived from it.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-checkbox';
```

```html
<wi-checkbox label="Receive updates" name="updates"></wi-checkbox>
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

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

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Native forms

This custom element is not form-associated. Read its value or selection explicitly; an enclosing form does not automatically submit it or expose native constraint validation for the host.

<!-- component-docs-source: sha256:463b69fae43b018d8fe9b1066eb99c84c23eee6546f86098db2ad11bb4f19843 -->
