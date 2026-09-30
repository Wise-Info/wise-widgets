import type { Preview } from '@storybook/web-components-vite';
import { html } from 'lit';
import { INITIAL_VIEWPORTS } from 'storybook/viewport';
import '../src/styles/index.scss';
import './storybook.css';

const stripStorybookPreviewWrapper = (source: string) => {
  const trimmedSource = source.trim();
  const wrapperMatch = trimmedSource.match(
    /^<section\b(?=[^>]*\bclass=(["'])[^"']*\bstorybook-preview\b[^"']*\1)[^>]*>\s*([\s\S]*?)\s*<\/section>$/,
  );

  if (!wrapperMatch) {
    return source;
  }

  return wrapperMatch[2].replace(/^ {2}/gm, '').trim();
};

const preview: Preview = {
  parameters: {
    docs: {
      source: {
        transform: stripStorybookPreviewWrapper,
      },
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    viewport: {
      options: INITIAL_VIEWPORTS,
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
      return html`<section class="storybook-preview">${story()}</section>`;
    },
  ],
};

export default preview;
