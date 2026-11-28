# wi-checkbox-group

`wi-checkbox-group` renders a multi-choice option set from `options`, each a `wi-checkbox`. Use `button` mode when the selection should look like segmented buttons, and `selectAll` to add a leading "select all" checkbox.

Option identity is `option.value`, falling back to `option.label`. `optionsProps` is merged first, then each option's own props, then the group's `readOnly`/`disabled` are OR-ed in (an individually disabled option stays disabled even if the group is not). The group's `required` is *not* pushed onto every option (that would require every box to be ticked); it is communicated by the group label and accessible description instead.

Select-all reflects the selectable options only. It selects or clears editable options while preserving the prior selection of disabled and read-only options; when no option is editable, select-all is disabled.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-checkbox-group';
```

```html
<wi-checkbox-group id="channels" label="Channels"></wi-checkbox-group>
```

Assign complex data as element properties after the markup exists:

```js
const group = document.querySelector('#channels');
group.options = [{ label: 'Email', value: 'email' }, { label: 'SMS', value: 'sms' }];
group.value = ['email'];
group.addEventListener('wi-value-change', (event) => console.log(event.detail.value));
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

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

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Native forms

This custom element is not form-associated. Read its value or selection explicitly; an enclosing form does not automatically submit it or expose native constraint validation for the host.


## Layout and composition

`layout="flex"` (default) and `layout="grid" columns="3"` select the shared layout. `gap` is a design token (default `2`); `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width` follow the shared layout contract. Direction and wrap apply only to flex; `justify-items` applies only to grid. `whole` forces a single unwrapped flex row and zero gap for segmented controls.

Generated data entries render before slotted children. Slotted content is unmanaged: callers manage its disabled state, selection and events. Group selection and select-all do not include hand-written children.

<!-- component-docs-source: sha256:7b2947ecde439d34fa9e1beff0864342ea1b081fac2ceb74d3aea832f89007df -->
