# wi-grid

A layout-only Grid container with equal-width columns. Its children are grid items; use `wi-group` for semantically related content.

## Status and quick start

Implemented. Import the component and shared stylesheet:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-grid';
```

```html
<wi-grid columns="3" justify-items="center"><span>One</span><span>Two</span></wi-grid>
```

## Properties

| HTML attribute | JavaScript property | Meaning | Default |
| --- | --- | --- | --- |
| `gap` | `gap` | Project spacing token string `0`–`4` | `2` |
| `align-items` | `alignItems` | `start`, `center`, `end`, `stretch`, `baseline` | `stretch` |
| `justify-content` | `justifyContent` | `start`, `center`, `end`, `space-between`, `space-around`, `space-evenly` | `start` |
| `inline` | `inline` | Use inline layout | `false` |
| `full-width` | `fullWidth` | Set host width to 100% | `false` |
| `columns` | `columns` | Equal-width grid columns, strings `1`–`12` | `1` |
| `justify-items` | `justifyItems` | `start`, `center`, `end`, `stretch`; aligns each item on the inline axis | `stretch` |

`gap` refers to the project's `--gap-N` tokens, not pixels or Tailwind's numbered scale. `align-items` aligns items on the Flex cross axis or Grid block axis. `justify-content` distributes Flex items or Grid tracks; it does not align individual items within Grid cells. Boolean HTML attributes are true when present.

The default slot accepts children. The host itself is the layout container; it does not add group or form semantics. The `--wi-grid-gap` CSS variable controls spacing.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its types from the package root or corresponding component entry.

<!-- component-docs-source: sha256:677f0bfccaa5ed94e9fca8fc9afee11f8b9453f10d291c5970fdf642428191b9 -->
