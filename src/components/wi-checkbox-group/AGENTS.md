# wi-checkbox-group — agent guide

## Choose and use

Status: implemented. Assign `options` and selected `value` as JavaScript arrays. Listen for `wi-value-change` and read the full selected array from `detail.value`. Select-all preserves the existing state of disabled and read-only options and reflects editable options only. Required is communicated by a group description; native form validation remains unsupported. Verify selections, disabled options and accessible group label.

Import `wise-widgets/wi-checkbox-group` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


For native forms, read the element state explicitly: the custom element is not form-associated and does not submit itself or provide native constraint validation for the host.


Layout supports `layout`, `columns`, `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width`; `whole` forces an unwrapped flex row. Generated entries precede slotted children, which are unmanaged and do not participate in group selection or select-all.

<!-- component-docs-source: sha256:7b2947ecde439d34fa9e1beff0864342ea1b081fac2ceb74d3aea832f89007df -->
