# Copilot Instructions for wise-widgets

## Project Overview

**wise-widgets** is a Web Components UI library built with [Lit Element](https://lit.dev/). It provides reusable, customizable UI components with the `wi-` prefix.

## Language Policy

- **All documentation and code comments MUST be written in English**
- Exception: Files in `docs.local/` folder may use other languages (e.g., Chinese)
- This includes: README, AI.md files, code comments, JSDoc, commit messages

## Reference UI Libraries

When developing, you may reference the following UI libraries for design inspiration and implementation ideas, but **create original implementations - do NOT copy directly**:

1. **nio-widgets** - `/Users/lane/Downloads/NIO/nio-widgets`
2. **wise-widgets (React version)** - `/Users/lane/Playground/wise-widgets`
3. **rs-fe-common** - `/Users/lane/Downloads/lucid/rs-fe-common`

## Project Structure

```
wise-widgets/
├── src/
│   ├── components/        # All UI components
│   │   ├── wi-{name}/     # Component directory
│   │   └── COMPONENTS.ai.md  # Component index for AI
│   ├── styles/            # Global styles and tokens
│   ├── tokens/            # Design tokens
│   ├── types/             # Shared TypeScript types
│   └── utils/             # Utility functions
├── docs-src/              # Documentation source
├── docs.local/            # Local docs (may use non-English)
├── tests/                 # Test files
└── AI.md                  # AI usage guide
```

## Component Structure Standards

Each component directory should contain:

```
wi-{component}/
├── wi-{component}.ts      # Main component file
├── wi-{component}.scss    # Styles (imported as ?inline)
├── index.ts               # Public exports
├── types.ts               # (Optional) Component-specific types
├── AI.md                  # (Optional) AI reference for this component
└── wi-{component}-group.ts # (Optional) Group/compound component
```

## Coding Standards

### Component Template

```typescript
import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import styles from './wi-{component}.scss?inline';

@customElement('wi-{component}')
export class Wi{Component} extends LitElement {
  // Properties with decorators
  @property({ type: String }) label = '';
  @property({ type: Boolean }) disabled = false;

  static override styles = css`
    :host {
      display: inline-block;
    }
    ${unsafeCSS(styles)}
  `;

  override render() {
    return html`<!-- template -->`;
  }
}

// Global type declaration for HTML tag
declare global {
  interface HTMLElementTagNameMap {
    'wi-{component}': Wi{Component};
  }
}
```

### Import Patterns

```typescript
// Internal imports using path aliases
import '#components/wi-button';
import { WiButton } from '#components';
import type { CommonProps } from '#types';
import { someUtil } from '#utils';

// SCSS imports (always use ?inline)
import styles from './wi-component.scss?inline';
```

### Property Decorators

```typescript
// String property
@property({ type: String }) label = '';

// Boolean property
@property({ type: Boolean }) disabled = false;

// Number property
@property({ type: Number }) count = 0;

// Object/Array property
@property({ type: Object }) data: MyType = {};
@property({ type: Array }) items: string[] = [];

// Reflected attribute
@property({ type: String, reflect: true }) variant: 'primary' | 'secondary' = 'primary';
```

### Event Handling Pattern

Components should support an `events` property for flexible event binding:

```typescript
export type ComponentEvents = {
  [K in EventKeys]?: EventListener;
};

@property({ type: Object }) events: ComponentEvents = {};
```

### Lifecycle Methods

```typescript
// Always call super methods
override connectedCallback() {
  super.connectedCallback();
  // Setup logic
}

override disconnectedCallback() {
  super.disconnectedCallback();
  // Cleanup logic
}

override firstUpdated() {
  // Run once after first render
}

override updated(changedProperties: Map<string, any>) {
  super.updated(changedProperties);
  // React to property changes
}
```

## Styling Standards

### SCSS Structure

```scss
// wi-{component}.scss

// Use CSS custom properties for theming
:host {
  --wi-component-color: var(--wi-color-primary, #007bff);
  --wi-component-padding: var(--wi-spacing-md, 8px);
}

// Base styles
.wi-{component} {
  color: var(--wi-component-color);
  padding: var(--wi-component-padding);
}

// State modifiers
:host([disabled]) {
  opacity: 0.5;
  pointer-events: none;
}

// Variants
:host([variant="primary"]) { }
:host([variant="secondary"]) { }
```

### Design Tokens

- Use CSS custom properties with `--wi-` prefix
- Reference global tokens from `src/styles/` and `src/tokens/`
- Support both light and dark themes

## Slot Patterns

```typescript
// Default slot
html`<slot></slot>`;

// Named slots
html`
  <slot name="prefix"></slot>
  <slot></slot>
  <slot name="suffix"></slot>
`;

// Slot with fallback
html`<slot name="icon"><wi-icon name="default"></wi-icon></slot>`;
```

## Accessibility Requirements

- Use semantic HTML elements
- Include ARIA attributes where needed
- Support keyboard navigation
- Ensure proper focus management
- Maintain color contrast ratios

## Testing Guidelines

- Write unit tests in `tests/units/`
- Use Vitest for testing
- Test component rendering, properties, events, and accessibility

## Documentation Standards

### Component AI.md Template

Each component should have an `AI.md` file:

```markdown
# wi-{component}

> Brief description

## Usage

\`\`\`html
<wi-{component} prop="value">Content</wi-{component}>
\`\`\`

## Properties

| Property | Type   | Default | Description |
| -------- | ------ | ------- | ----------- |
| prop     | string | ''      | Description |

## Events

| Event  | Detail    | Description   |
| ------ | --------- | ------------- |
| change | { value } | Fired when... |

## Slots

| Slot    | Description  |
| ------- | ------------ |
| default | Main content |

## CSS Custom Properties

| Property             | Default | Description |
| -------------------- | ------- | ----------- |
| --wi-component-color | #000    | Text color  |
```

## AI Agent Specific Instructions

### When Creating New Components

1. Check if similar component exists in the reference libraries
2. Create all required files (`.ts`, `.scss`, `index.ts`)
3. Add export to `src/components/index.ts`
4. Update `AI.md` documentation
5. Add to `COMPONENTS.ai.md` index

### When Modifying Components

1. Read existing component code thoroughly
2. Maintain backward compatibility
3. Update documentation if API changes
4. Run tests after changes

### Code Quality Checklist

- [ ] TypeScript strict mode compatible
- [ ] ESLint/Biome rules satisfied
- [ ] Proper type exports
- [ ] CSS custom properties used for theming
- [ ] Accessibility considered
- [ ] Documentation updated

## Design Principles

- Components should be simple and reusable
- Support custom styles and themes
- Follow Web Components standards
- Provide excellent TypeScript support
- Maintain small bundle size
- Ensure cross-browser compatibility

## Build & Development

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build library
npm run build

# Run tests
npm run test

# Lint code
npm run lint
```
