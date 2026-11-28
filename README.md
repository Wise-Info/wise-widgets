# wise-widgets AI Agent Guide

> This document is designed for AI agents to understand and use the wise-widgets component library effectively.

## Overview

项目目标与产品设计方向参见 [Wise Widgets 产品愿景与设计方向](docs/wise-widgets-vision.zh-CN.md)。

**wise-widgets** is a Web Components UI library built with [Lit Element](https://lit.dev/). It provides a set of reusable, customizable UI components with the `wi-` prefix.

## Installation

```bash
npm install wise-widgets
```

## Import Components

```typescript
// Import all components
import 'wise-widgets';

// Or import specific components
import { WiButton, WiInput, WiCard } from 'wise-widgets';

// Or import from component path
import { WiButton } from 'wise-widgets/components/wi-button';
```

## Usage Patterns

### HTML Usage

```html
<wi-button label="Click me"></wi-button>
<wi-input placeholder="Enter text"></wi-input>
<wi-card>
  <span slot="header">Card Title</span>
  <p>Card content</p>
</wi-card>
```

### JavaScript/TypeScript Usage

```typescript
// Create element programmatically
const button = document.createElement('wi-button');
button.label = 'Submit';
button.events = {
  onclick: () => console.log('clicked'),
};
document.body.appendChild(button);
```

### Framework Integration

#### Lit/Web Components

```typescript
import { html } from 'lit';
import 'wise-widgets';

render() {
  return html`
    <wi-button
      label="Submit"
      .events=${{ onclick: this.handleClick }}
    ></wi-button>
  `;
}
```

#### React (with wrapper)

```tsx
import { WiButton } from 'wise-widgets/react';

function App() {
  return (
    <WiButton
      label="Submit"
      onClick={() => {}}
    />
  );
}
```

## Component Index

See [COMPONENTS.ai.md](./src/components/COMPONENTS.ai.md) for the complete component reference.

### Available Components

| Component    | Tag                 | Description              |
| ------------ | ------------------- | ------------------------ |
| Button       | `<wi-button>`       | Clickable button element |
| Input        | `<wi-input>`        | Text input field         |
| Textarea     | `<wi-textarea>`     | Multi-line text input    |
| Checkbox     | `<wi-checkbox>`     | Checkbox input           |
| Radio        | `<wi-radio>`        | Radio button input       |
| Switch       | `<wi-switch>`       | Toggle switch            |
| Card         | `<wi-card>`         | Container card           |
| Modal        | `<wi-modal>`        | Modal dialog             |
| Dialog       | `<wi-dialog>`       | Dialog component         |
| Table        | `<wi-table>`        | Data table               |
| List         | `<wi-list>`         | List container           |
| Tab          | `<wi-tab>`          | Tab navigation           |
| Tag          | `<wi-tag>`          | Tag/badge element        |
| Icon         | `<wi-icon>`         | Icon component           |
| Notification | `<wi-notification>` | Notification/toast       |
| Pagination   | `<wi-pagination>`   | Page navigation          |
| Breadcrumb   | `<wi-breadcrumb>`   | Breadcrumb navigation    |
| Divider      | `<wi-divider>`      | Visual separator         |
| Heading      | `<wi-heading>`      | Heading text             |
| Paragraph    | `<wi-paragraph>`    | Paragraph text           |
| Code         | `<wi-code>`         | Code display             |
| Flex         | `<wi-flex>`         | Flexbox container        |
| Grid         | `<wi-grid>`         | Grid container           |
| Column       | `<wi-column>`       | Column layout            |
| Group        | `<wi-group>`        | Element grouping         |
| Panel        | `<wi-panel>`        | Panel container          |
| Header       | `<wi-header>`       | Page header              |
| Sidebar      | `<wi-sidebor>`      | Sidebar navigation       |
| Router       | `<wi-router>`       | Client-side router       |
| Key-Value    | `<wi-key-value>`    | Key-value display        |

## Common Patterns

### Event Handling

```typescript
// Method 1: events property (recommended)
<wi-button .events=${{ onclick: handler }}></wi-button>

// Method 2: Custom event listeners
const button = document.querySelector('wi-button');
button.addEventListener('click', handler);
```

### Styling

Components use Shadow DOM. To customize styles:

```css
/* CSS custom properties */
wi-button {
  --wi-button-bg: #007bff;
  --wi-button-color: white;
}

/* ::part() selector (if exposed) */
wi-button::part(button) {
  border-radius: 8px;
}
```

### Slots

Many components support slots for content projection:

```html
<wi-card>
  <span slot="header">Title</span>
  <p>Default slot content</p>
  <span slot="footer">Footer</span>
</wi-card>
```

## TypeScript Support

All components export their types:

```typescript
import type { WiButton, ButtonEvents } from 'wise-widgets';

const events: ButtonEvents = {
  onclick: (e) => console.log(e),
};
```

## Component Documentation

Each component has its own AI documentation file at:

```
src/components/wi-{name}/AI.md
```

These files contain:

- Component description
- Properties (with types)
- Events
- Slots
- Usage examples
- TypeScript types

## Best Practices for AI Agents

1. **Always check component AI.md** before using a component
2. **Use TypeScript types** for type safety
3. **Prefer `.events` property** over inline event handlers
4. **Use slots** for content projection
5. **Apply styles via CSS custom properties** when available

## Browser MCP for visual checks

This workspace includes Playwright MCP for browser automation and screenshots during development.

- The dependency is installed as `@playwright/mcp`.
- VS Code/Copilot can pick it up from `.vscode/settings.json`.
- The server runs in headless mode by default, so it works well in terminal-driven environments and still supports screenshots.

You can also launch it manually from the repository root:

```bash
npm run mcp:browser
```

## Local development

Run `npm run dev:all` to start the docs development server and Storybook together. Both listen on all network interfaces, so other devices on the LAN can access the addresses printed in the terminal. Run `npm run dev` or `npm run storybook` to start either one separately.

`npm run biome` checks the 1024-line file limit, then formats and checks the project. Files over 512 lines, function bodies over 256 lines, and cognitive complexity over 16 produce warnings; files over 1024 lines produce errors. Biome checks only the file types it supports and excludes generated `docs`. Lit Analyzer remains available through `npm run check:all`.
