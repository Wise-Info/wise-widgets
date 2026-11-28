# wi-button-group — agent guide

## Choose and use

Status: implemented. Assign `items` and `itemsProps` as JavaScript properties. Child `wi-button-click` events bubble from the buttons; group disabled state disables generated buttons, not slotted children. Verify each action and disabled state.

Import `wise-widgets/wi-button-group` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.


Layout supports `layout`, `columns`, `align-items`, `justify-content`, `justify-items`, `inline`, and `full-width`; `whole` forces an unwrapped flex row. Generated entries precede unmanaged slotted children; callers manage their disabled state.

<!-- component-docs-source: sha256:d6b4f64567fdba3846e0cb838d8f2de2bee790cfe1ec8021c8c8a6e898346d33 -->
