import fs from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { plexFontsPlugin } from './scripts/vite-plex-fonts';

// Simple plugin to copy specific files (like AI.md)
function copyAiDocs() {
  return {
    name: 'copy-ai-docs',
    writeBundle() {
      const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), 'src');
      const distDir = resolve(dirname(fileURLToPath(import.meta.url)), 'dist');

      // Recursively find and copy AI.md files
      function copyFiles(dir: string) {
        if (!fs.existsSync(dir)) return;

        const files = fs.readdirSync(dir);
        for (const file of files) {
          const fullPath = resolve(dir, file);
          const stat = fs.statSync(fullPath);

          if (stat.isDirectory()) {
            copyFiles(fullPath);
          } else if (file.endsWith('.ai.md') || file === 'AI.md') {
            // Calculate relative path from src to maintain structure
            const relPath = relative(srcDir, fullPath);
            const destPath = resolve(distDir, relPath);

            // Ensure dest directory exists
            fs.mkdirSync(dirname(destPath), { recursive: true });

            // Copy file
            fs.copyFileSync(fullPath, destPath);
            console.info(`Copied AI Doc: ${relPath}`);
          }
        }
      }

      copyFiles(srcDir);
    },
  };
}

export default defineConfig({
  plugins: [plexFontsPlugin(), copyAiDocs()],
  publicDir: false,
  build: {
    minify: false, // Optional: usually we don't minify individual modules heavily, or let consumers do it? But for library it's good to keep it readable or use basic minification. Let's keep it default or simple.
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) => id === 'lit' || id.startsWith('lit/') || id === 'prismjs' || id.startsWith('prismjs/'),
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js', // Keep original file names
        dir: 'dist',
      },
    },
    outDir: 'dist',
    emptyOutDir: false, // Important: don't wipe dist as we might run this after or before the bundle build which writes to dist too.
  },
});
