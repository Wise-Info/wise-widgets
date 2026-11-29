# wi-key-value

**Status:** Implemented. Use it to display a single name and its associated value, such as a field on a details page.

## Quick start

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-key-value';
```

```html
<wi-key-value label="Reference" value="007"></wi-key-value>

<wi-key-value label="Support" direction="horizontal">
  <a href="mailto:help@example.com">Email support</a>
</wi-key-value>
```

## Interface

[types.ts](./types.ts) is the public TypeScript interface entry point. Import `WiKeyValueProps` from `wise-widgets/wi-key-value`.

| Attribute / property | Type                       | Default    | Behavior                                                                   |
| -------------------- | -------------------------- | ---------- | -------------------------------------------------------------------------- |
| `label`              | `string`                   | `''`       | Visible name. Provide a meaningful label for every item.                   |
| `value`              | `string \| number \| null` | missing    | Plain display value. Missing, `null` and empty strings display an em dash. |
| `direction`          | `vertical \| horizontal`   | `vertical` | Stacks the pair or places it side by side.                                 |

HTML attributes remain text, including leading zeroes. Assign a JavaScript property to pass a number, such as `element.value = 0`. A child element or non-whitespace text in the default slot takes precedence over `value`. Remove the content to restore the plain value.

## Composition and accessibility

The component renders its own native `dl`, `dt`, and `dd`, with the label first in both layouts. Use a regular container, `wi-grid`, or `wi-group` for several fields. Give links in the value meaningful text. Slotted controls retain their original keyboard behavior.

Text inherits the surrounding theme. Spacing uses the shared `--gap-1` token. The component displays supplied values and supports no custom events. Format or mask sensitive data before passing it to the component.

<!-- component-docs-source: sha256:d3bc3a31a725b8424d3a1517e43665c548ff5b0aa432bd6511cd945fe8ae418a -->
