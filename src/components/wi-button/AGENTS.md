# wi-button — agent guide

## Choose and use

Status: implemented. Use for an action or link. Set `label` for icon-only buttons. `href` selects link rendering; `wi-button-click` bubbles with `{ label, value, href }`. A disabled control blocks activation. Verify its accessible name and action.

Import `wise-widgets/wi-button` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.

<!-- component-docs-source: sha256:7841ce3cc39ae05baf1f6416b449a7c78883171143a1824177dd740eb42770d4 -->
