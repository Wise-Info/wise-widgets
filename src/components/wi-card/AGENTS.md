# wi-card — agent guide

Use `wi-card` for related content that needs a visual surface. Load `wise-widgets/styles` and register the element through `wise-widgets/wi-card`.

## Usage

- Place the body directly inside the card. Put `slot="header"` or `slot="footer"` on a direct child when you need a heading, introduction, action, or supporting content.
- Choose a native heading level that fits the page. Use a link for navigation or a button for an action, and attach handlers to those controls. The card adds no tab stop and dispatches no custom events.
- Compose the content with HTML or existing widgets. The card has no data, title, or action properties.

## Verification

Use the example in [README.md](./README.md) and the public interface in [`types.ts`](./types.ts). Check that the initial content has a heading and a working disclosure, remove the optional slot children and verify the remaining body has no empty header or footer space, then confirm the disclosure can be focused and opened with the keyboard.

<!-- component-docs-source: sha256:dd88fb7ffc5cc3f9cf980132ed8d71c0337fc9500f5cf5b55413e3cfe192fda7 -->
