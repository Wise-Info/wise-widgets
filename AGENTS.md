<!-- codebase-memory-mcp:start -->
# Codebase Knowledge Graph (codebase-memory-mcp)

Prefer MCP graph tools for code discovery: `search_graph`, `trace_path`,
`get_code_snippet`, `query_graph`, and `get_architecture`, in that order.
Use text search for literals, configuration, non-code files, or when the graph
does not provide enough information.
<!-- codebase-memory-mcp:end -->

## Collaboration preference

Before changing code, assess whether the requested outcome and approach are
clear. Proceed with explicit requests, previously confirmed approaches, and
routine reversible implementation choices. When a consequential design choice
remains unclear, explain the proposed approach and wait for confirmation.

## Component documentation

When creating or changing a widget's implementation, API, README or AGENTS guide, follow [the component documentation standard](blueprints/component-documentation.md). Review both component documents and refresh their source fingerprint after changes; also review affected components when shared behavior or package exports change.
