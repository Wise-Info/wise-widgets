import { globSync } from 'node:fs';
import type { StorybookConfig } from '@storybook/web-components-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: [
    ...(globSync('stories/**/*.mdx').length ? ['../stories/**/*.mdx'] : []),
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],

  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-vitest',
    '@chromatic-com/storybook',
    '@storybook/addon-mcp',
  ],

  framework: '@storybook/web-components-vite',

  staticDirs: [
    './public',
    { from: '../node_modules/@ibm', to: '/' },
  ],

  viteFinal: (config) =>
    mergeConfig(config, {
      optimizeDeps: {
        include: [
          ...(config.optimizeDeps?.include || []),
          'lit',
          'lit/decorators.js',
          'lit/directive.js',
          'lit/directive-helpers.js',
          'lit/directives/class-map.js',
          'lit/directives/if-defined.js',
          'lit/directives/unsafe-html.js',
          'lit/directives/style-map.js',
        ],
      },
    }),

  features: {
    experimentalReview: true
  }
};
export default config;
