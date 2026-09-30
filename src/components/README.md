# wise-widgets Components Index (AI Reference)

> Complete component reference for AI agents.

## Component Categories

### Form Components

- [wi-button](./wi-button/README.md) - Button element
- [wi-input](./wi-input/README.md) - Text input
- [wi-textarea](./wi-textarea/README.md) - Multi-line input
- [wi-checkbox](./wi-checkbox/README.md) - Checkbox
- [wi-radio](./wi-radio/README.md) - Radio button
- [wi-switch](./wi-switch/README.md) - Toggle switch

### Layout Components

- [wi-flex](./wi-flex/README.md) - Flexbox container
- [wi-grid](./wi-grid/README.md) - Grid container
- [wi-column](./wi-column/README.md) - Column layout
- [wi-group](./wi-group/README.md) - Element grouping
- [wi-divider](./wi-divider/README.md) - Visual separator

### Container Components

- [wi-card](./wi-card/README.md) - Card container
- [wi-panel](./wi-panel/README.md) - Panel container
- [wi-modal](./wi-modal/README.md) - Modal dialog
- [wi-dialog](./wi-dialog/README.md) - Dialog

### Navigation Components

- [wi-tabs](./wi-tabs/README.md) - Tab navigation
- [wi-breadcrumb](./wi-breadcrumb/README.md) - Breadcrumb
- [wi-pagination](./wi-pagination/README.md) - Pagination
- [wi-router](./wi-router/README.md) - Client router
- [wi-header](./wi-header/README.md) - Page header
- [wi-aside](./wi-aside/README.md) - Sidebar

### Data Display Components

- [wi-table](./wi-table/README.md) - Data table
- [wi-list](./wi-list/README.md) - List
- [wi-key-value](./wi-key-value/README.md) - Key-value pairs
- [wi-tag](./wi-tag/README.md) - Tag/badge
- [wi-icon](./wi-icon/README.md) - Icon

### Typography Components

- [wi-heading](./wi-heading/README.md) - Heading
- [wi-paragraph](./wi-paragraph/README.md) - Paragraph
- [wi-code](./wi-code/README.md) - Code block

### Feedback Components

- [wi-notification](./wi-notification/README.md) - Notification/toast

## Quick Reference

### Import Pattern

```typescript
import { Wi{ComponentName} } from 'wise-widgets';
// or
import { Wi{ComponentName} } from 'wise-widgets/components/wi-{component-name}';
```

### Tag Pattern

```html
<wi-{component-name} [props]>[slots]</wi-{component-name}>
```

### Type Import Pattern

```typescript
import type { Wi{ComponentName}, {ComponentName}Props } from 'wise-widgets';
```
