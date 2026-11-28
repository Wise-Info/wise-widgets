import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const dist = resolve('dist');
const aliases = { '#core': 'core/index', '#types': 'types/index', '#components': 'components/index', '#utils': 'utils/index', '#src': 'index' };
function rewrite(file, source) {
  return source.replace(/(['"])(#[\w/-]+)(\1)/g, (match, quote, specifier) => {
    const key = Object.keys(aliases).find((alias) => specifier === alias || specifier.startsWith(`${alias}/`));
    if (!key) return match;
    const suffix = specifier.slice(key.length);
    const target = suffix ? `${aliases[key].replace(/\/index$/, '')}${suffix}` : aliases[key];
    let rel = relative(dirname(file), join(dist, target)).split(sep).join('/');
    if (!rel.startsWith('.')) rel = `./${rel}`;
    return `${quote}${rel}.js${quote}`;
  }).replace(/(['"])(\.{1,2}\/[^'"]+)(\1)/g, (match, quote, specifier) => {
    let target = specifier.replace(/\.ts$/, '');
    const absolute = resolve(dirname(file), target);
    if (existsSync(`${absolute}.d.ts`)) target += '.js';
    else if (existsSync(join(absolute, 'index.d.ts'))) target += '/index.js';
    else return match;
    return `${quote}${target}${quote}`;
  });
}
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.d.ts')) writeFileSync(file, rewrite(file, readFileSync(file, 'utf8')).replace(/^import ['"]\.\/styles\/index\.scss['"];?\s*$/m, ''));
  }
}
walk(dist);
for (const entry of readdirSync('src/components', { withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith('wi-')) continue;
  const source = join('src/components', entry.name);
  const target = join(dist, 'components', entry.name);
  for (const name of ['README.md', 'AGENTS.md', 'types.ts']) {
    const from = join(source, name), to = join(target, name);
    if (!existsSync(from)) throw new Error(`Missing ${from}`);
    cpSync(from, to);
    if (name === 'types.ts') writeFileSync(to, rewrite(to, readFileSync(to, 'utf8')));
  }
}
