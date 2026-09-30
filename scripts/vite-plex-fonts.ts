import fs from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin, ResolvedConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, '..');
const PLEX_PACKAGES = ['plex-sans', 'plex-serif', 'plex-mono'];

interface PlexFont {
  pkg: string;
  path: string;
}

/**
 * Vite plugin to serve and bundle only needed IBM Plex fonts.
 *
 * In dev mode: serves requests from node_modules/@ibm/ transparently
 * In build mode: scans CSS for referenced fonts and emits only those files
 */
export function plexFontsPlugin(): Plugin {
  let config: ResolvedConfig;
  const referencedFonts = new Set<PlexFont>();

  return {
    name: 'vite-plex-fonts',

    configResolved(resolvedConfig) {
      config = resolvedConfig;
    },

    resolveId(id: string) {
      // In dev mode, resolve plex font requests to actual files
      if (config.command !== 'serve') return;

      for (const pkg of PLEX_PACKAGES) {
        if (id.startsWith(`/@ibm/${pkg}/`) || id.startsWith(`/plex-${pkg.split('-')[1]}/`)) {
          // Normalize the path
          let filePath = id;
          if (id.startsWith('/plex-')) {
            filePath = `/@ibm/${pkg}${id.replace(`/plex-${pkg.split('-')[1]}`, '')}`;
          }
          const resolved = resolve(PROJECT_ROOT, 'node_modules', filePath.slice(1));
          if (fs.existsSync(resolved)) {
            return resolved;
          }
        }
      }
      return undefined;
    },

    load(id: string) {
      // In dev mode, serve font files
      if (config.command !== 'serve') return;

      for (const pkg of PLEX_PACKAGES) {
        if (id.includes(`node_modules/@ibm/${pkg}/`)) {
          if (id.endsWith('.woff2') || id.endsWith('.woff') || id.endsWith('.ttf')) {
            return null; // Let Vite handle the file serving
          }
        }
      }
      return undefined;
    },

    async writeBundle(options) {
      if (config.command !== 'build') return;

      // options.dir is already an absolute path when available
      let distPath = options.dir;
      if (!distPath) {
        // Fall back to resolving build.outDir relative to root
        const root = config.root || '.';
        distPath = resolve(root, config.build.outDir);
      }

      // Recursively find and read all CSS files in the output directory
      const findCssFiles = (dir: string): string[] => {
        const cssFiles: string[] = [];
        try {
          const files = fs.readdirSync(dir);
          for (const file of files) {
            const filePath = resolve(dir, file);
            const stat = fs.statSync(filePath);
            if (stat.isDirectory()) {
              cssFiles.push(...findCssFiles(filePath));
            } else if (file.endsWith('.css')) {
              cssFiles.push(filePath);
            }
          }
        } catch (error) {
          // Ignore errors reading directories
        }
        return cssFiles;
      };

      try {
        const cssFiles = findCssFiles(distPath);

        for (const cssPath of cssFiles) {
          const css = fs.readFileSync(cssPath, 'utf-8');

          // Extract all font URLs
          const fontRegex = /\/plex-(?:sans|serif|mono)\/fonts\/[^'")\s]+\.woff2/g;
          let match;
          while ((match = fontRegex.exec(css)) !== null) {
            const fontPath = match[0];
            let pkg: string;
            if (fontPath.includes('/plex-sans/')) {
              pkg = 'plex-sans';
            } else if (fontPath.includes('/plex-serif/')) {
              pkg = 'plex-serif';
            } else {
              pkg = 'plex-mono';
            }

            // Extract path relative to package fonts dir
            const fontMatch = fontPath.match(/\/fonts\/(.+\.woff2)$/);
            if (fontMatch) {
              const relPath = `fonts/${fontMatch[1]}`;
              referencedFonts.add({ pkg, path: relPath });
            }
          }
        }
      } catch (error) {
        console.warn('[plex-fonts] Error reading dist:', error);
        return;
      }

      // Copy only referenced font files
      for (const font of referencedFonts) {
        const sourcePath = resolve(PROJECT_ROOT, 'node_modules', '@ibm', font.pkg, font.path);
        const destPrefix = font.pkg.includes('sans')
          ? 'plex-sans'
          : font.pkg.includes('serif')
            ? 'plex-serif'
            : 'plex-mono';
        const destPath = resolve(distPath, destPrefix, font.path);

        try {
          // Ensure destination directory exists
          const destDir = dirname(destPath);
          fs.mkdirSync(destDir, { recursive: true });

          // Copy the file
          fs.copyFileSync(sourcePath, destPath);
        } catch (error) {
          console.warn(`[plex-fonts] Failed to copy font: ${sourcePath}`, error);
        }
      }

      if (referencedFonts.size > 0) {
        console.info(`[plex-fonts] Copied ${referencedFonts.size} Plex font files`);
      }
    },

    configureServer(server) {
      // In dev mode, serve plex fonts from node_modules
      return () => {
        server.middlewares.use((req, res, next) => {
          if (!req.url) return next();

          for (const pkg of PLEX_PACKAGES) {
            const prefix = `/plex-${pkg.split('-')[1]}/`;
            if (req.url.startsWith(prefix)) {
              const fontPath = req.url.slice(prefix.length);
              const filePath = resolve(PROJECT_ROOT, 'node_modules', '@ibm', pkg, fontPath);

              if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                res.setHeader('Content-Type', 'font/woff2');
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
                res.end(fs.readFileSync(filePath));
                return;
              }
            }
          }
          next();
        });
      };
    },
  };
}
