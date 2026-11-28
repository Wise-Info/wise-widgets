# wi-icon — agent guide

## Choose and use

Status: implemented. Use a supported icon code point. For a meaningful standalone icon set `decorative="false"` and provide an accessible `label`; icons are decorative by default. Check the icon font is available and verify its accessible name when meaningful.

Import `wise-widgets/wi-icon` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.

<!-- component-docs-source: sha256:ae62afdbb7bfb03705cc745be2d01c57841c48838bec4b8f3f04f328764bdaaa -->
