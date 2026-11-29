# wi-card

Use a card to give related content its own surface. The component lays out the content you supply.

## Status and quick start

Implemented. Register the element and load the theme tokens with a bundler:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-card';
```

```html
<wi-card>
  <h2 slot="header">Workspace access</h2>
  <p>Your subscription includes access for five members.</p>
  <details slot="footer">
    <summary>View access details</summary>
    <p>Workspace administrators can invite new members.</p>
  </details>
</wi-card>
```

## Slots and composition

| Slot     | Use                                                                                      |
| -------- | ---------------------------------------------------------------------------------------- |
| Default  | Main content, including text, elements, and custom elements.                             |
| `header` | Optional heading or introduction, supplied on a direct child with `slot="header"`.       |
| `footer` | Optional actions or supporting content, supplied on a direct child with `slot="footer"`. |

Unassigned header and footer slots take up no space. Supply named slot elements only when you have content for them. Choose the heading level for the surrounding document. Native links, buttons, and disclosures keep their own keyboard behavior. The card itself has no interactive role or tab stop.

## Styling and interface

The card is a block-level container. Its surface, border, radius, and spacing use the shared theme tokens. The card has no widget-specific attributes, properties, or custom events.

[`types.ts`](./types.ts) is the component interface entry point. Import `WiCardProps` from the package root or `wise-widgets/wi-card`.

<!-- component-docs-source: sha256:dd88fb7ffc5cc3f9cf980132ed8d71c0337fc9500f5cf5b55413e3cfe192fda7 -->
