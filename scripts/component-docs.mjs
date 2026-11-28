import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const [mode, ...args] = process.argv.slice(2);
const rootIndex = args.indexOf('--root');
const root = resolve(rootIndex < 0 ? '.' : args[rootIndex + 1]);
const componentIndex = args.indexOf('--component');
const component = componentIndex < 0 ? undefined : args[componentIndex + 1];
if (!['check', 'stamp'].includes(mode) || (componentIndex >= 0 && !component)) {
  console.error('Usage: node scripts/component-docs.mjs check|stamp [--component wi-name]');
  process.exit(2);
}
const base = join(root, 'src/components');
const directories = readdirSync(base, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('wi-') && (!component || entry.name === component))
  .map((entry) => entry.name).sort();
if (!directories.length) throw new Error(`No matching component: ${component ?? base}`);
const marker = /\n?<!-- component-docs-source: sha256:[a-f0-9]{64} -->\s*$/;
let failed = false;
for (const name of directories) {
  const dir = join(base, name);
  const files = [];
  function collect(path) {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const file = join(path, entry.name);
      if (entry.isDirectory()) collect(file);
      else if (/\.(ts|tsx|js|jsx|scss|css|svg)$/.test(entry.name)) files.push(file);
    }
  }
  collect(dir);
  const hash = createHash('sha256');
  for (const file of files.sort()) hash.update(relative(dir, file).replaceAll('\\', '/')).update('\0').update(readFileSync(file)).update('\0');
  const stamp = `<!-- component-docs-source: sha256:${hash.digest('hex')} -->`;
  for (const doc of ['README.md', 'AGENTS.md']) {
    const path = join(dir, doc);
    let content;
    try { content = readFileSync(path, 'utf8'); } catch { console.error(`Missing ${relative(root, path)}`); failed = true; continue; }
    if (mode === 'stamp') writeFileSync(path, `${content.replace(marker, '').trimEnd()}\n\n${stamp}\n`);
    else if (!content.trimEnd().endsWith(stamp)) { console.error(`Review ${relative(root, path)}: source fingerprint changed or missing`); failed = true; }
  }
}
if (failed) process.exitCode = 1;
else console.log(`${mode === 'check' ? 'Checked' : 'Stamped'} documentation for ${directories.length} component directories.`);
