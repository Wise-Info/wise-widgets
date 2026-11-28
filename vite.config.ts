import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { plexFontsPlugin } from './scripts/vite-plex-fonts.ts';

export default defineConfig({
  plugins: [plexFontsPlugin()],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      name: 'WiseWidgets',
      formats: ['es'],
      fileName: 'wise-widgets',
    },
    rollupOptions: {
      external: (id) => id === 'prismjs' || id.startsWith('prismjs/'),
    },
    cssCodeSplit: false,
    outDir: 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '#components': fileURLToPath(
        new URL('./src/components', import.meta.url),
      ),
      '#core': fileURLToPath(new URL('./src/core', import.meta.url)),
      '#styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
      '#types': fileURLToPath(new URL('./src/types', import.meta.url)),
      '#utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
    },
  },
});
