# wi-group

A semantic group for related content with an optional label. It can render data items and arrange those items together with slotted children in Flex or Grid.

## Status and quick start

Implemented. Import the component and shared stylesheet:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-group';
```

```html
<wi-group label="Actions" layout="grid" columns="2"><span>One</span><span>Two</span></wi-group>
```

## Properties

| HTML attribute | JavaScript property | Meaning | Default |
| --- | --- | --- | --- |
| `gap` | `gap` | Project spacing token string `0`–`4` | `2` |
| `align-items` | `alignItems` | `start`, `center`, `end`, `stretch`, `baseline` | `stretch` |
| `justify-content` | `justifyContent` | `start`, `center`, `end`, `space-between`, `space-around`, `space-evenly` | `start` |
| `inline` | `inline` | Use inline layout | `false` |
| `full-width` | `fullWidth` | Set host width to 100% | `false` |
| `layout` | `layout` | `flex`, `grid` | `flex` |
| `columns` | `columns` | Equal-width grid columns, strings `1`–`12`; Grid only | `1` |
| `direction` | `direction` | `row`, `row-reverse`, `column`, `column-reverse`; Flex only | `row` |
| `wrap` | `wrap` | `nowrap`, `wrap`, `wrap-reverse`; Flex only | `nowrap` |
| `justify-items` | `justifyItems` | `start`, `center`, `end`, `stretch`; Grid only | `stretch` |
| `label` | `label` | Optional group label | — |
| `required` | `required` | Mark the label as required | `false` |
| — | `items` | Array of supported item descriptors | `[]` |

`gap` refers to the project's `--gap-N` tokens, not pixels or Tailwind's numbered scale. `align-items` aligns items on the Flex cross axis or Grid block axis. `justify-content` distributes Flex items or Grid tracks; it does not align individual items within Grid cells. Boolean HTML attributes are true when present.

## Contents and semantics

Set `items` as a JavaScript array, not an HTML attribute. Supported item kinds are text, icon, button, and radio. Generated items render first, followed by children in the default slot; both inputs can be used together.

```html
<wi-group id="tools" label="Tools"><span>Settings</span></wi-group>
<script type="module">
  import 'wise-widgets/wi-group';
  document.querySelector('#tools').items = [{ kind: 'text', label: 'Status' }];
</script>
```

`required` displays a label marker and exposes the English description “Required” on the semantic group; this component does not itself implement native form submission or constraint validation. The internal element has `role="group"` and an accessible name when `label` is provided. CSS parts `group`, `label`, `inner`, and `item` are available. `--wi-group-gap` controls item spacing and `--wi-group-label-gap` controls label spacing.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its types from the package root or corresponding component entry.

<!-- component-docs-source: sha256:47844420b0bf3f8e9eec5dafdb6fe9b9e11fcaf7d3298b1d50d2dddfd1a7a0e2 -->
