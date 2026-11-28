# wi-radio — agent guide

## Choose and use

Status: implemented. Use for a radio choice; for a managed set use `wi-radio-group`. Assign `label` and `value` as JavaScript properties: HTML attributes are not observed. `wi-value-change` carries `{ name, value, label }`, and the element updates `checked`. Verify label, selection and keyboard behavior in the intended composition.

Import `wise-widgets/wi-radio` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


For native forms, read the element state explicitly: the custom element is not form-associated and does not submit itself or provide native constraint validation for the host.

<!-- component-docs-source: sha256:33f0b0a7680b9e1990375caed23826cad43579aa8b5b5701b6edf3b8408b711c -->
