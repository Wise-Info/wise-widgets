import css from '@eslint/css';
import markdown from '@eslint/markdown';
import { defineConfig } from 'eslint/config';

import { configs as wcLintConfigs } from 'eslint-plugin-wc';
import { configs as litLintConfigs } from 'eslint-plugin-lit';

export default defineConfig([
  wcLintConfigs['flat/recommended'],
  litLintConfigs['flat/recommended'],
  {
    files: ['**/*.css', '**/*.scss', '**/*.sass', '**/*.less'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
  },
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
  },
]);
