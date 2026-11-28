# wi-input — agent guide

## Choose and use

Status: implemented. Use for single-line input and provide a label. `wi-value-change` fires while typing; `wi-change` fires on commit; clear emits both. The element updates `value`. It is not form-associated: read its value explicitly instead of relying on FormData or native form validation. Verify label, input, events and error prompt.

Import `wise-widgets/wi-input` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.

<!-- component-docs-source: sha256:0853fd968e9b33efda4b24b1ae3a1af949aeb147c27c70be0bd69a16294da2da -->
