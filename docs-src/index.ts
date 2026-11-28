// Library styles (tokens, fonts, normalize) and component registration.
import '@wise-widgets/styles';
import '@wise-widgets';

// Docs-only custom elements used by the `#/colors`, `#/theming`, and `#/agent-eval` pages.
import './guides/agent-eval';
import './guides/colors';
import './guides/theming';

// Docs shell: global light-DOM styles + <docs-app>.
import './styles/index.scss';
import './app/docs-app';

const app = document.querySelector<HTMLDivElement>('#app');
const docs = document.createElement('docs-app');

if (app) {
  app.replaceChildren(docs);
} else {
  document.body.append(docs);
}
