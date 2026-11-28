# wi-checkbox — agent guide

## Choose and use

Status: implemented. Use for an independent checked state. `wi-value-change` provides `{ name, value, checked }`; the element updates `checked` and clears `indeterminate` after a user change. `readOnly` blocks toggling. Verify its label and checked state.

Import `wise-widgets/wi-checkbox` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


For native forms, read the element state explicitly: the custom element is not form-associated and does not submit itself or provide native constraint validation for the host.

<!-- component-docs-source: sha256:463b69fae43b018d8fe9b1066eb99c84c23eee6546f86098db2ad11bb4f19843 -->
