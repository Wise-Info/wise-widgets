# wi-group — agent guide

## Choose and use

Status: implemented. Use for semantically related content with an optional label. Set `items` as a JavaScript array; generated items are followed by slotted children, and both can coexist. `required` marks the label and exposes the English description “Required” on the semantic group, but does not implement native form validation.

Import `wise-widgets/wi-group` and load `wise-widgets/styles`. `gap` uses project spacing tokens, not arbitrary CSS lengths. `full-width` sets the host width to 100%; HTML boolean attributes are true when present. See [README.md](./README.md) for properties, defaults, semantics, and examples; [types.ts](./types.ts) is the type interface.

## Verify

Exercise the intended layout, inputs and alignment in a browser. When changing implementation, review both documents against source and update the fingerprint using the component documentation standard.

<!-- component-docs-source: sha256:47844420b0bf3f8e9eec5dafdb6fe9b9e11fcaf7d3298b1d50d2dddfd1a7a0e2 -->
