import { defineConfig, loadEnv } from 'vite';

import packageJson from './package.json' with { type: 'json' };
import { plexFontsPlugin } from './scripts/vite-plex-fonts.ts';

console.info(`Building ${packageJson.name} v${packageJson.version}`);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, './', '');

  return {
    plugins: [plexFontsPlugin()],
    base: mode === 'production' ? '/wise-widgets/' : './',
    root: './docs-src',
    publicDir: './public',

    server: {
      open: true,
      port: Number(env.DOCS_PORT) || 4000,
      cors: false,
    },
    build: {
      outDir: '../docs',
      emptyOutDir: true,
      sourcemap: true,
      rollupOptions: {
        input: { docs: new URL('./docs-src/index.html', import.meta.url).pathname },
      },
    },

    resolve: {
      alias: [
        {
          find: '@wise-widgets/styles',
          replacement: new URL('./src/styles/index.scss', import.meta.url)
            .pathname,
        },
        {
          find: '@wise-widgets',
          replacement: new URL('./src/index.ts', import.meta.url).pathname,
        },
      ],
    },
  };
});
