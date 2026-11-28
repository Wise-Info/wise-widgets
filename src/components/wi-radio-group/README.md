# wi-radio-group

`wi-radio-group` renders a single-choice option set from `options`. Use `button` mode when the selection should look like segmented buttons.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-radio-group';
```

```html
<wi-radio-group id="plan" label="Plan"></wi-radio-group>
```

Assign complex data as element properties after the markup exists:

```js
const group = document.querySelector('#plan');
group.options = [{ label: 'Basic', value: 'basic' }, { label: 'Pro', value: 'pro' }];
group.value = 'basic';
group.addEventListener('wi-value-change', (event) => console.log(event.detail.value));
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` / `name` | `string` | - |
| `value` | `string \| number \| boolean` | - |
| `options` | `WiRadioGroupOption[]` | `[]` |
| `optionsProps` | `Partial<WiRadioProps>` | `{}` |
| `button` | `boolean \| { shape?, size? }` | `false` |
| `whole` | `boolean` | `false` |
| `required` / `readOnly` / `disabled` | `boolean` | `false` |
| `error` / `prompt` | `boolean` / `string` | `false` / - |
| `gap` | `WiGroupGap` | `'2'` |
| `direction` | `WiGroupDirection` | `'row'` |
| `justifyContent` (`justify-content`) | `start` / `end` / `center` / `space-between` / `space-around` / `space-evenly` | `start` |
| `wrap` | `WiGroupWrap` | `nowrap` |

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
  "options": [
    { "label": "Basic", "value": "basic" },
    { "label": "Pro", "value": "pro" }
  ]
}
```

Invalid enum values fall back to defaults. Duplicate option values warn in development but still render deterministically.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Native forms

This custom element is not form-associated. Read its value or selection explicitly; an enclosing form does not automatically submit it or expose native constraint validation for the host.


## Layout and composition

`layout="flex"` (default) and `layout="grid" columns="3"` select the shared layout. `gap` is a design token (default `2`); `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width` follow the shared layout contract. Direction and wrap apply only to flex; `justify-items` applies only to grid. `whole` forces a single unwrapped flex row and zero gap for segmented controls.

Generated data entries render before slotted children. Slotted content is unmanaged: callers manage its disabled state, selection and events. Group selection does not include hand-written children.

<!-- component-docs-source: sha256:48ea140591958069b9e1182ffdbf4ef38118d48df1ad09dab716127c10c4d488 -->
