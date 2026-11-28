# wi-input

`wi-input` renders one native `<input>` associated with a `<label>`: a text-entry field with an
optional side/floating label, prefix/suffix adornments, a clear button, and a password visibility
toggle. Use it for a single line of text, numbers, email, url, tel or search input.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-input';
```

```html
<wi-input label="Email" name="email" type="email"></wi-input>
```

Listen for updates after the markup exists:

```js
document.querySelector('wi-input').addEventListener('wi-value-change', (event) => {
  console.log(event.detail.value);
});
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## When to use

- Any single-line form field: name, email, password, search box, amount, phone number, URL.
- When you need a leading/trailing adornment (currency symbol, unit, icon) or a clear button.

## When NOT to use

- Multi-line text — `wi-textarea` is currently a placeholder; use a working multiline control until it is implemented.
- A fixed set of choices — use `wi-radio-group`/`wi-checkbox-group`/a `<select>`-like component
  instead of free text.
- A segmented / one-time-code input — not implemented yet (see Limitations).

## Structure & accessibility

The native `<input>` lives in shadow DOM, explicitly associated with its `<label>` element via
`for`/`id` (adornments and buttons sit outside the `<label>`, so they never leak into the input's
accessible name). `prompt` text is linked to the input via `aria-describedby`; `error` sets
`aria-invalid="true"` on the input. `readOnly` sets the native `readonly` attribute (the value
stays focusable/selectable but cannot be edited) — it does **not** disable the field the way
`disabled` does. `wi-input` is not form-associated, so its value is never submitted by an
enclosing `<form>` either way.

## Events

| Event | Detail | Fired |
| --- | --- | --- |
| `wi-value-change` | `{ name?, value }` | On every native `input` event (live typing), and when the clear button is clicked. |
| `wi-change` | `{ name?, value }` | On the native `change` event (commit/blur), and when the clear button is clicked. |

Both events bubble and are composed. `wi-input` also writes the new value back onto its own
`value` property, so re-reading `el.value` after either event reflects the current value.

## Limitations

- **Not form-associated.** The native `<input>` is inside shadow DOM and this element does not yet
  use `ElementInternals`/`attachInternals()`, so it will not participate in a surrounding
  `<form>`'s native submission, validation UI (`:invalid`, `reportValidity()`) or `FormData`.
  Read `value` from the event detail (or the element property) instead of form submission for now.
- Segmented / one-time-code (OTP) input is not implemented.
- `options` (native datalist-style suggestions) is not implemented.
- `submittable`/`onInputSubmit`, `validator`, `trim` and `transform` from the source React
  component are intentionally not ported — hosts should listen to `wi-value-change`/`wi-change`
  instead of passing callback props.

## Agent Example

```json
{
  "component": "wi-input",
  "label": "Email",
  "name": "email",
  "type": "email",
  "required": true,
  "placeholder": "ada@example.com",
  "prefix": { "icon": "e88a" },
  "autoComplete": "email"
}
```

Invalid example (falls back to defaults, with issues reported):

```json
{
  "component": "wi-input",
  "shape": "pill",
  "size": "huge",
  "minLength": 10,
  "maxLength": 5
}
```

`shape` and `size` fall back to `"rounded"`/`"middle"`; `minLength` (10) is greater than
`maxLength` (5) so it is dropped and only `maxLength` is kept.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.

<!-- component-docs-source: sha256:0853fd968e9b33efda4b24b1ae3a1af949aeb147c27c70be0bd69a16294da2da -->
