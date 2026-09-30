import fs from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin, ResolvedConfig } from 'vite';

const IBM_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'node_modules',
  '@ibm',
);
// URL prefix used in src/styles/fonts.scss → package under node_modules/@ibm
const PLEX_PACKAGES = ['plex-sans', 'plex-serif', 'plex-mono'];
const FONT_URL = /\/(plex-(?:sans|serif|mono))\/(fonts\/[^'")\s?#]+\.woff2)/g;

function fontFile(pkg: string, path: string): string | undefined {
  const file = resolve(IBM_DIR, pkg, path);
  // Guard against path traversal outside the package.
  if (!file.startsWith(join(IBM_DIR, pkg))) return undefined;
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : undefined;
}

function cssFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return cssFiles(path);
    return entry.name.endsWith('.css') ? [path] : [];
  });
}

/**
 * Serves IBM Plex fonts from node_modules/@ibm in dev, and copies only the
 * woff2 files referenced by the built CSS into the output directory.
 */
export function plexFontsPlugin(): Plugin {
  let config: ResolvedConfig;

  return {
    name: 'vite-plex-fonts',

    configResolved(resolved) {
      config = resolved;
    },

    // Registered directly (not as a post hook) so it runs before Vite's
    // SPA/HTML fallback.
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] ?? '';
        const [, pkg, ...rest] = url.split('/');
        if (!PLEX_PACKAGES.includes(pkg)) return next();
        const file = fontFile(pkg, rest.join('/'));
        if (!file) return next();
        res.setHeader('Content-Type', 'font/woff2');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        fs.createReadStream(file).pipe(res);
      });
    },

    writeBundle(options) {
      const outDir =
        options.dir ?? resolve(config.root, config.build.outDir);
      const copied = new Set<string>();
      for (const css of cssFiles(outDir)) {
        for (const [, pkg, path] of fs
          .readFileSync(css, 'utf-8')
          .matchAll(FONT_URL)) {
          const key = `${pkg}/${path}`;
          const source = fontFile(pkg, path);
          if (copied.has(key) || !source) continue;
          const dest = resolve(outDir, pkg, path);
          fs.mkdirSync(dirname(dest), { recursive: true });
          fs.copyFileSync(source, dest);
          copied.add(key);
        }
      }
      if (copied.size > 0) {
        config.logger.info(`[plex-fonts] copied ${copied.size} font files`);
      }
    },
  };
}
