import type { Preview } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../src/styles/index.scss';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },

    options: {
      storySort: {
        order: [
          'Components',
          [
            'General',
            ['Overview', 'wi-icon', 'wi-button', 'wi-button-group'],
            'Layout',
            ['Overview', 'wi-group'],
            'Navigation',
            ['Overview'],
            'Data Input',
            ['Overview', 'wi-radio', 'wi-radio-group'],
            'Data Display',
            ['Overview'],
            'Feedback',
            ['Overview'],
          ],
        ],
      },
    },
  },

  tags: ['autodocs'],
  decorators: [
    (story) => {
      return html`<section style="display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 1rem;">${story()}</section>`;
    },
  ],
};

export default preview;
