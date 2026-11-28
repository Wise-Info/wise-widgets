# wi-flex — agent guide

## Choose and use

Status: implemented. Use for layout-only Flex children. CSS-style `align-items` / `alignItems` and `justify-content` / `justifyContent` control alignment.

Import `wise-widgets/wi-flex` and load `wise-widgets/styles`. `gap` uses project spacing tokens, not arbitrary CSS lengths. `full-width` sets the host width to 100%; HTML boolean attributes are true when present. See [README.md](./README.md) for properties, defaults, semantics, and examples; [types.ts](./types.ts) is the type interface.

## Verify

Exercise the intended layout, inputs and alignment in a browser. When changing implementation, review both documents against source and update the fingerprint using the component documentation standard.

<!-- component-docs-source: sha256:16e0fcee0c70d55851f3b7dca947e40daf240ef43a90c220602f77ddf31c0645 -->
