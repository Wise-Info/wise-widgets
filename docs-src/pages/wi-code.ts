import type { DocPage } from './types.js';

export const wiCodePage: DocPage = {
  id: 'wi-code', title: 'wi-code', category: 'Data Display', status: 'beta',
  summary: 'Display code with optional syntax highlighting, line numbers, and copying. Install the optional prismjs peer dependency to enable highlighting.',
  examples: [
    { title: 'Syntax highlighting', html: '<wi-code language="javascript" code="const answer = 42;"></wi-code>' },
    { title: 'Plain text', html: '<wi-code code="No highlighter is loaded for plain text."></wi-code>' },
    {
      title: 'Multiline code',
      description: 'Place source text inside the component to preserve its indentation and line breaks.',
      html: `<wi-code language="javascript" heading="greetings.js">const users = [
  { name: 'Ada', active: true },
  { name: 'Grace', active: false },
  { name: 'Linus', active: true },
];

function greetActiveUsers(users) {
  return users
    .filter((user) => user.active)
    .map((user) => \`Hello, \${user.name}!\`);
}

console.log(greetActiveUsers(users));</wi-code>`,
    },
    { title: 'Wrapped code', html: '<wi-code language="html" wrap code="&lt;button&gt;A long line of example code&lt;/button&gt;"></wi-code>' },
    { title: 'TSX highlighting', html: `<wi-code language="tsx" heading="Greeting.tsx">type Props = { name: string };

export function Greeting({ name }: Props) {
  return &lt;h1&gt;Hello, {name}!&lt;/h1&gt;;
}</wi-code>` },
  ],
};
