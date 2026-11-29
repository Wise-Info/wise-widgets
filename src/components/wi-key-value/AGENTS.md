# wi-key-value — agent guide

Use `wi-key-value` for one named display value. Import `wise-widgets/styles` and `wise-widgets/wi-key-value`.

- Supply a visible `label`. Pass plain text as the `value` attribute. To retain a numeric type, set the `value` property. HTML `value="007"` preserves the leading zeroes, and a JavaScript value of `0` renders as `0`. Missing, null and empty values render as an em dash.
- Put a link, another element, or non-whitespace text in the default slot to override the plain value. Give interactive children their own accessible names.
- Arrange multiple items with an ordinary container or an existing layout component. Each item already renders a complete native description pair.
- Pass only the text suitable for display. Apply data formatting and masking before rendering.

Read [README.md](./README.md) for examples and [types.ts](./types.ts) for the public interface. For behavior changes, run `npm test -- --run tests/units/components/wi-key-value.test.ts` and review both documents before updating their source fingerprints.

<!-- component-docs-source: sha256:d3bc3a31a725b8424d3a1517e43665c548ff5b0aa432bd6511cd945fe8ae418a -->
