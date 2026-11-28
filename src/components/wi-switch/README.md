# wi-switch

`wi-switch` is a binary toggle backed by a native checkbox input carrying `role="switch"` and `aria-checked`. Toggling takes effect immediately.

Use it for on/off settings ("Enable notifications") or a choice between exactly two labeled options (`options` mode, e.g. "Monthly / Yearly"). Do **not** use it for three or more choices (use `wi-radio-group`) or for agreement to terms (consider `wi-checkbox`; like the switch, it does not currently participate in native form submission).


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-switch';
```

```html
<wi-switch label="Enable notifications" name="notifications"></wi-switch>
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## Two modes

- **Boolean mode** (no `options`): the value is a boolean. Any `value` is accepted; truthiness decides the on state. Following the HTML boolean-attribute convention, the strings `""` and `"false"` mean off, so `value="false"` in markup works as expected.
- **Two-option mode** (`options` is a tuple of exactly two `{ label?, icon?, value? }`, index 0 = off, index 1 = on): the value is the selected option's typed value (`option.value ?? option.label`, falling back to `false`/`true`). `wi-value-change` emits that typed value — never the DOM string. A `value` matching neither option shows the off state and logs a warning.

The track shows the current option's label/icon and slides the thumb; both faces are `aria-hidden` (state is exposed through `aria-checked`), so give the switch a `label` (or slot content) as its accessible name.

## Behavior

- Keyboard: `Space` (native) and `Enter` (added for `role="switch"`) toggle the switch.
- `readOnly` blocks changes but keeps the switch focusable and fully readable (`aria-readonly="true"`); `disabled` blocks changes and grays the switch out. Unlike the React source, `readOnly` does **not** disable the native input.
- `error` colors track, label and prompt with the danger color. `prompt` renders below the switch; `promptLevel` (`safe | notice | caution | danger`) colors it explicitly.
- `required` marks the native input required and adds an asterisk to the label.

## Events

| Event | Detail |
| --- | --- |
| `wi-value-change` | `{ name?, value }` — `value` is the typed value (boolean, or the option's value) |

The element also updates its own `value` property when the user toggles it, so it works uncontrolled; hosts that treat `value` as controlled can simply write it back.

## Agent examples

Boolean mode:

```json
{
  "component": "wi-switch",
  "label": "Enable notifications",
  "name": "notifications",
  "value": true,
  "usage": "safe"
}
```

Two-option mode:

```json
{
  "component": "wi-switch",
  "label": "Billing cycle",
  "name": "billing",
  "value": "monthly",
  "options": [
    { "label": "Monthly", "value": "monthly" },
    { "label": "Yearly", "value": "yearly", "icon": "e88a" }
  ]
}
```

Invalid input (fails closed — the prop falls back to its default and a structured warning is logged once per instance):

```json
{
  "component": "wi-switch",
  "label": "Broken",
  "size": "huge",
  "usage": "urgent",
  "options": [{ "label": "Only one" }]
}
```

`size: "huge"` → `"middle"`, `usage: "urgent"` → `"normal"`, and the one-element `options` tuple is dropped (boolean mode), each with a `Did you mean …?` style console warning.

## Styling

State and variants are styled through reflected host attributes (`usage`, `size`, `disabled`, `readonly`, `error`, `label-position`, `prompt-level`, `required`) and `--wi-switch-*` custom properties that fall back through `var(--override, var(--token, fallback))`. Shadow parts: `switch`, `input`, `track`, `thumb`, `label`, `prompt`. See `spec.ts` (`cssVars`, `cssParts`) for the authoritative list.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Native forms

This custom element is not form-associated. Read its value or selection explicitly; an enclosing form does not automatically submit it or expose native constraint validation for the host.

<!-- component-docs-source: sha256:a2bcbf27da68dd7a4b6ceee0b14baf1ba15fc97777e79aad540bec95851858eb -->
