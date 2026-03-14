import css from '@eslint/css';
import markdown from '@eslint/markdown';
import { defineConfig } from 'eslint/config';
import { configs as litLintConfigs } from 'eslint-plugin-lit';
import storybook from 'eslint-plugin-storybook';
import { configs as wcLintConfigs } from 'eslint-plugin-wc';

export default defineConfig([
  {
    ignores: [
      '**/*.js',
      '**/*.jsx',
      '**/*.ts',
      '**/*.tsx',
      '**/*.mjs',
      '**/*.cjs',
      '**/*.mts',
      '**/*.cts',
      '**/*.json',
      '**/*.jsonc',
      '**/*.css',
    ],
  },
  wcLintConfigs['flat/recommended'],
  litLintConfigs['flat/recommended'],
  {
    files: ['**/*.scss', '**/*.sass', '**/*.less'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
    rules: {},
  },
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
    rules: {
      'markdown/fenced-code-language': 'off',
    },
  },
  // biome-ignore lint/suspicious/noExplicitAny: <>
  ...(storybook.configs['flat/recommended'] as any[]),
]);
