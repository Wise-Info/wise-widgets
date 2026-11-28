# wi-radio

`wi-radio` renders one native radio input wrapped in a label.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-radio';
```

```html
<wi-radio id="basic" name="plan"></wi-radio>
```

`label` and `value` are JavaScript properties, not HTML attributes:

```js
const radio = document.querySelector('#basic');
radio.label = 'Basic';
radio.value = 'basic';
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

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

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Native forms

This custom element is not form-associated. Read its value or selection explicitly; an enclosing form does not automatically submit it or expose native constraint validation for the host.

<!-- component-docs-source: sha256:33f0b0a7680b9e1990375caed23826cad43579aa8b5b5701b6edf3b8408b711c -->
