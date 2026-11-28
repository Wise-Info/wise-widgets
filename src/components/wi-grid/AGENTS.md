# wi-grid — agent guide

## Choose and use

Status: implemented. Use for layout-only equal-width Grid children; `columns` is a string from `1` to `12`, not CSS multi-column layout. `justify-items` aligns each Grid item.

Import `wise-widgets/wi-grid` and load `wise-widgets/styles`. `gap` uses project spacing tokens, not arbitrary CSS lengths. `full-width` sets the host width to 100%; HTML boolean attributes are true when present. See [README.md](./README.md) for properties, defaults, semantics, and examples; [types.ts](./types.ts) is the type interface.

## Verify

Exercise the intended layout, inputs and alignment in a browser. When changing implementation, review both documents against source and update the fingerprint using the component documentation standard.

<!-- component-docs-source: sha256:677f0bfccaa5ed94e9fca8fc9afee11f8b9453f10d291c5970fdf642428191b9 -->
