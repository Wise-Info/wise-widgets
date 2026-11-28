# wi-button-group

`wi-button-group` is data-driven. Prefer `items` over manually authored children for generated UI.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-button-group';
```

```html
<wi-button-group id="actions" label="Actions"></wi-button-group>
```

Assign complex data as element properties after the markup exists:

```js
const group = document.querySelector('#actions');
group.items = [{ label: 'Cancel' }, { label: 'Save', type: 'major' }];
group.addEventListener('wi-button-click', (event) => console.log(event.detail));
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | - | Group label. |
| `required` | `boolean` | `false` | Show required indicator on the label. |
| `inline` | `boolean` | `false` | Render the group inline. |
| `gap` | `WiGroupGap` | `'2'` | Gap between buttons. |
| `direction` | `WiGroupDirection` | `'row'` | Layout direction. |
| `justifyContent` (`justify-content`) | `start` / `end` / `center` / `space-between` / `space-around` / `space-evenly` | `start` | Justify content. |
| `wrap` | `WiGroupWrap` | `nowrap` | Wrap behaviour. |
| `items` | `WiButtonGroupItem[]` | `[]` | Button item props array. |
| `itemsProps` | `Partial<WiButtonProps>` | `{}` | Shared props applied to every button. |
| `whole` | `boolean` | `false` | Fuse buttons into a segmented control (gap becomes 0). |
| `disabled` | `boolean` | `false` | Disable all buttons in the group. |

## Agent Example

```json
{
  "component": "wi-button-group",
  "itemsProps": { "size": "small", "type": "minor" },
  "items": [
    { "label": "Cancel" },
    { "label": "Save", "type": "major", "usage": "safe" }
  ]
}
```

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.


## Layout and composition

`layout="flex"` (default) and `layout="grid" columns="3"` select the shared layout. `gap` is a design token (default `2`); `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width` follow the shared layout contract. Direction and wrap apply only to flex; `justify-items` applies only to grid. `whole` forces a single unwrapped flex row and zero gap for segmented controls.

Generated data entries render before slotted children. Slotted content is unmanaged: callers manage its disabled state and events.

<!-- component-docs-source: sha256:d6b4f64567fdba3846e0cb838d8f2de2bee790cfe1ec8021c8c8a6e898346d33 -->
