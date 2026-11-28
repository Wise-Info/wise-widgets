# wi-code — agent guide

## Choose and use

Status: implemented. Use for displaying source code. The `code` property, even when empty, takes precedence over light DOM text. Highlighting loads Prism on demand; install `prismjs` for highlighting. Escape HTML in text content. Verify accessible region name, content and copy behavior where used.

Import `wise-widgets/wi-code` to register the custom element and load `wise-widgets/styles` in the application. See the working example and detailed contract in [README.md](./README.md). For TypeScript, use the public interface exposed through [types.ts](./types.ts) and import the type from the package entry.

## Verify

Exercise the component in the target application and check the behavior described above. When changing its implementation, review the README and this guide against the source and update the documentation fingerprint as described in the repository component documentation standard.

<!-- component-docs-source: sha256:044a3863ae40f67196eb79d97ede4c3c0d245169ba3de34c936de055cbe29e40 -->
