# wi-flex

A slot-based flex container. Use for arranging children with consistent spacing. Children are placed in the **light DOM** (plain HTML slot); the host element itself applies all flex styles.

## When to use

- Laying out items in rows or columns with token-constrained gaps
- Building toolbars, button bars, and inline layouts
- Any simple flex arrangement where children are slotted directly

## When NOT to use

- For complex grid layouts — use `wi-grid` instead
- For form field groups with labels and accessibility — use `wi-group`
- When you need arbitrary CSS — this component constrains flex properties to design tokens

## Usage (agent JSON)

```json
{ "wi-flex": { "direction": "row", "gap": "2", "align": "center", "justify": "start", "wrap": "nowrap", "inline": false, "block": false } }
```

### Toolbar composition example

```json
{
  "wi-flex": {
    "inline": true,
    "align": "center",
    "gap": "1",
    "_children": [
      { "wi-button": { "label": "Undo", "type": "minor", "size": "small" } },
      { "wi-divider": { "direction": "vertical" } },
      { "wi-button": { "label": "Save", "type": "major", "size": "small" } }
    ]
  }
}
```

## Invalid input example

```json
{ "wi-flex": { "direction": "diagonal", "gap": "xs", "align": "top" } }
```

All invalid values fall back to their defaults (`"row"`, `"2"`, `"stretch"`) with warning issues.