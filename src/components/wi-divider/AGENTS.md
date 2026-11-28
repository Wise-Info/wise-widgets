# wi-divider — agent guide

## Choose and use

Status: implemented. Use for a semantic separator; set `direction="vertical"` for a vertical separator. It renders `role="separator"` and an orientation. Verify orientation and label when supplied.

Use `thickness="thin|bold|heavy"` to select the global border width tokens; the default is `thin`. Use `usage="muted"` for the subtle global border color. For per-instance overrides use `--divider-width` or `--divider-color`; check the result in the active theme.

Import `wise-widgets/wi-divider` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.

<!-- component-docs-source: sha256:87b2940d7177b6771660165938057051ec2d0ee2d261a5a69b8ea05f76f9d17f -->
