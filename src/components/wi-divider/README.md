# wi-divider

A visual separator line with an optional label. Use to divide content sections or items within a page. For flex-based spacing containers, use `wi-flex` or `wi-group` instead.

**Vertical dividers** work inline inside a flex row — set `direction="vertical"`.

## When to use

- Separating sections in a page or card
- Dividing items in a toolbar or menu
- Adding visual breaks between blocks of content

## When NOT to use

- For spacing between items — use `wi-flex` with a `gap` prop
- For semantic grouping — use `wi-flex` or `wi-group`

## Usage (agent JSON)

```json
{ "wi-divider": { "label": "Section", "labelPosition": "center", "direction": "horizontal", "lineStyle": "solid", "spacing": "2", "usage": "normal" } }
```

## Invalid input example

```json
{ "wi-divider": { "direction": "diagonal", "spacing": "999" } }
```

`direction` falls back to `"horizontal"`; `spacing` falls back to `"2"`. Both produce warning issues.