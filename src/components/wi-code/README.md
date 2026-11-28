# wi-code

`wi-code` displays code as text immediately. To enable syntax highlighting, install its optional peer dependency:

```sh
npm install prismjs
```

```js
import 'wise-widgets/wi-code';
```

```html
<wi-code language="javascript" code="const answer = 42;"></wi-code>
```

You can also put source text inside the element. Whitespace and newlines are preserved:

```html
<wi-code language="javascript">const answer = 42;
console.log(answer);</wi-code>
```

When `code` is set, including to an empty string, it takes precedence over element content. Content changes update highlighting and copying. Escape HTML source as `&lt;` and `&gt;`: the browser parses markup before the component can read it. Content in named slots such as `actions` is not part of the source.

The supported languages are HTML (also `markup` or `xml`), CSS, JavaScript (`js`), TypeScript (`ts`), JSX, TSX, Markdown, JSON and Bash (`shell`). The core and requested grammar load on demand. Unknown languages and load failures display plain text. Some bundlers require `prismjs` at application build time even though the import is dynamic; install it when bundling code that uses highlighting.

Set the `code`, `language`, `heading`, `description`, `maxHeight`, and `theme` properties. `theme` accepts `auto`, `light`, and `dark`. Boolean properties `highlight`, `showLanguage`, `lineNumbers`, `copyButton`, and `bordered` default to true; set them to `false` as JavaScript properties to disable them. `wrap` defaults to false. Attribute names for the compound properties are `show-language`, `line-numbers`, `copy-button`, and `max-height`. Set `aria-label` to name the scrollable code region. The `actions` slot accepts additional header controls. Syntax colors can be customized through the `--code-*` CSS properties.


## Status and quick start

**Status:** Implemented. Import the component and the shared stylesheet in your application:

```js
import 'wise-widgets/styles';
import 'wise-widgets/wi-code';
```

```html
<wi-code language="javascript" code="const answer = 42;"></wi-code>
```

The JSON examples below, where present, illustrate data; they are not executable HTML.

## TypeScript interface

[`types.ts`](./types.ts) is the component interface entry point. Import its exported types from the package root or this component’s package entry.

<!-- component-docs-source: sha256:044a3863ae40f67196eb79d97ede4c3c0d245169ba3de34c936de055cbe29e40 -->
