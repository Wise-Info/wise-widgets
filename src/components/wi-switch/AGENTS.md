# wi-switch — agent guide

## Choose and use

Status: implemented. Use for a binary setting and give it an accessible label. For two-option mode assign exactly two options as a JavaScript property; index 0 is off and index 1 is on. `wi-value-change` returns the typed value and updates `value`. Verify keyboard toggling, labels, disabled and read-only states.

Import `wise-widgets/wi-switch` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


For native forms, read the element state explicitly: the custom element is not form-associated and does not submit itself or provide native constraint validation for the host.

<!-- component-docs-source: sha256:a2bcbf27da68dd7a4b6ceee0b14baf1ba15fc97777e79aad540bec95851858eb -->
