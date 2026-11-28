# Component documentation standard

Use this standard when creating or reviewing a widget's `README.md` and `AGENTS.md`. Both describe the current implementation. Adapt section order and add component-specific sections where useful; omit features the component does not have. `types.ts` is the public TypeScript interface entry point, which may re-export types derived elsewhere.

## README.md: reference for users

Include the component's purpose and current implementation status, actual package imports, a working minimal example for implemented widgets, and a link to `types.ts`. Document the public properties and defaults, attribute/property differences, events and event details, slots, CSS parts and variables, accessibility, form behavior and limitations whenever applicable. Point to the actual source of truth if a comprehensive reference is maintained elsewhere. A JSON illustration is data, not runnable HTML or a framework integration. Examples must use actual package exports and component behavior.

For a placeholder, describe what exists today, identify it as temporary, and document registration and the current interface without inventing functionality. Remove or revise the status when the implementation changes. If a directory contains multiple custom elements, document each separately.

## AGENTS.md: task guidance for agents

State the widget's current capabilities and when to select it. Give the real import and only the usage facts that affect implementation: object/array property assignment, events and state ownership, form limitations, accessible names and keyboard behavior, or component-specific composition rules. Identify critical limitations directly instead of hiding them behind a link. End with checkable verification guidance and links to README and types; point to tests when implementation changes are relevant. This file guides both consumers and maintainers, but should not duplicate the full API reference or impose unrelated repository rules. Do not assume an agent automatically reads AGENTS files from installed packages: make documents discoverable via the component index.

## Review and freshness

After changing a component's source, styles or interface, review both documents against the actual implementation, update examples and status, then run:

```sh
node scripts/component-docs.mjs stamp --component wi-input
npm run check:component-docs
```

Replace `wi-input` with the directory name. The stamp is a SHA-256 fingerprint of component-local code and asset files, recorded at the end of both documents. `check:component-docs` fails when either is missing or the local files changed. The fingerprint is a review reminder, not proof of correctness: changes in shared core, dependencies, package exports or other components can change behavior without changing this fingerprint. Review affected components explicitly in those cases. Never refresh a stamp before reviewing both documents. `stamp` without a component reviews all directories only when all have actually been checked.
