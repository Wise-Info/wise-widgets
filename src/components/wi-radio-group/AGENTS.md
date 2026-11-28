# wi-radio-group — agent guide

## Choose and use

Status: implemented. Assign choices via the `options` property; set `value` as a property to preserve its type. `wi-value-change` carries `{ name, value, label }` and updates the group value. Verify one selected choice and the group accessible name.

Import `wise-widgets/wi-radio-group` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


For native forms, read the element state explicitly: the custom element is not form-associated and does not submit itself or provide native constraint validation for the host.


Layout supports `layout`, `columns`, `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width`; `whole` forces an unwrapped flex row. Generated entries precede slotted children, which are unmanaged and do not participate in group selection.

<!-- component-docs-source: sha256:48ea140591958069b9e1182ffdbf4ef38118d48df1ad09dab716127c10c4d488 -->
