import type { DocPage } from './types.js';

/**
 * Foundations → agent usage eval.
 *
 * Visualizes an experiment: two cheap LLMs built three UIs as JSON using only
 * the component catalog. The heavy lifting is done by `<agent-eval-view>`
 * (docs-src/guides/agent-eval): a model switcher and surface switcher that
 * renders the JSON into live components, shows the raw JSON, and lists the
 * semantic friction points each model reported.
 */
export const agentEvalPage: DocPage = {
  id: 'agent-eval',
  title: 'agent usage eval',
  category: 'Foundations',
  status: 'stable',
  summary:
    'Two cheap LLMs (Qwen 3.8-Flash and DeepSeek v4.1-Flash) built three UIs ' +
    'using only the component catalog, with zero schema violations. This page ' +
    'visualizes the rendered outputs and the semantic friction points each ' +
    'model reported — showing the gap between syntactic correctness and ' +
    'usable component APIs.',
  examples: [
    {
      title: 'Model and surface switcher',
      description:
        'Click the model buttons to switch between Qwen and DeepSeek outputs. ' +
        'Click the surface tabs to cycle through three surfaces: an account settings ' +
        'form, an editor toolbar, and an inline newsletter signup. The demo box ' +
        'renders the JSON as live components; the code panel shows the raw JSON; ' +
        'the friction section lists semantic issues the model encountered.',
      html: `
        <agent-eval-view></agent-eval-view>
      `,
      json: {
        note: 'See docs-src/pages/agent-eval/ for the JSON data files.',
        models: ['qwen3.8-flash.json', 'deepseek-v4.1-flash.json'],
      },
    },
  ],
};

export default agentEvalPage;
