# wi-flex

A layout-only Flex container. Its children are flex items; use `wi-group` for semantically related content.

## Status and quick start

Implemented. Import the component and shared stylesheet:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-flex';
```

```html
<wi-flex gap="2" align-items="center"><span>One</span><span>Two</span></wi-flex>
```

## Properties

| HTML attribute | JavaScript property | Meaning | Default |
| --- | --- | --- | --- |
| `gap` | `gap` | Project spacing token string `0`–`4` | `2` |
| `align-items` | `alignItems` | `start`, `center`, `end`, `stretch`, `baseline` | `stretch` |
| `justify-content` | `justifyContent` | `start`, `center`, `end`, `space-between`, `space-around`, `space-evenly` | `start` |
| `inline` | `inline` | Use inline layout | `false` |
| `full-width` | `fullWidth` | Set host width to 100% | `false` |
| `direction` | `direction` | `row`, `row-reverse`, `column`, `column-reverse` | `row` |
| `wrap` | `wrap` | `nowrap`, `wrap`, `wrap-reverse` | `nowrap` |

`gap` refers to the project's `--gap-N` tokens, not pixels or Tailwind's numbered scale. `align-items` aligns items on the Flex cross axis or Grid block axis. `justify-content` distributes Flex items or Grid tracks; it does not align individual items within Grid cells. Boolean HTML attributes are true when present.

The default slot accepts children. The host itself is the layout container; it does not add group or form semantics. The `--wi-flex-gap` CSS variable controls spacing.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its types from the package root or corresponding component entry.

<!-- component-docs-source: sha256:16e0fcee0c70d55851f3b7dca947e40daf240ef43a90c220602f77ddf31c0645 -->
