#!/usr/bin/env node
/**
 * Build design tokens:
 *   1. generate tokens/src/ref/colors.tokens.json from tokens/seeds.json
 *   2. Style Dictionary v5 → tokens/dist/tokens.css + theme-dark.css
 *   3. merge raw DTCG sources → tokens/dist/tokens.dtcg.json + theme-dark.dtcg.json
 *      (for Figma / Tokens Studio / DTCG validators; SD's built-in JSON format drops $value/$type)
 */
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';
import {
  createDarkDictionaryConfig,
  createLightDictionaryConfig,
  registerTokenTransforms,
} from '../style-dictionary.config.mjs';
import { writeColorRefs } from './generate-colors.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOKENS_DIR = resolve(HERE, '..');
const REPO_ROOT = resolve(TOKENS_DIR, '..');
const DIST_DIR = resolve(TOKENS_DIR, 'dist');

process.chdir(REPO_ROOT);

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function deepMerge(target, source) {
  const out = { ...target };
  for (const [key, value] of Object.entries(source)) {
    out[key] =
      isPlainObject(value) && isPlainObject(out[key])
        ? deepMerge(out[key], value)
        : value;
  }
  return out;
}

function countTokens(node) {
  if (!isPlainObject(node)) return 0;
  if (Object.hasOwn(node, '$value')) return 1;
  return Object.values(node).reduce(
    (sum, child) => sum + countTokens(child),
    0,
  );
}

function writeDtcg(name, tokens) {
  const file = resolve(DIST_DIR, name);
  writeFileSync(file, `${JSON.stringify(tokens, null, 2)}\n`);
  console.info(`[tokens] wrote ${name} (${countTokens(tokens)} tokens)`);
}

/**
 * SD's css/variables format cannot emit non-token declarations, so inject `color-scheme`
 * into each generated theme block (native controls / scrollbars follow the theme).
 */
function injectColorScheme(file, scheme) {
  const abs = resolve(DIST_DIR, file);
  const css = readFileSync(abs, 'utf8');
  const brace = css.indexOf('{\n');
  if (brace === -1)
    throw new Error(`[tokens] cannot inject color-scheme into ${file}`);
  const updated = `${css.slice(0, brace + 2)}  color-scheme: ${scheme};\n${css.slice(brace + 2)}`;
  writeFileSync(abs, updated);
}

rmSync(DIST_DIR, { recursive: true, force: true });
mkdirSync(DIST_DIR, { recursive: true });

// 1) seed → ref color ramps
writeColorRefs();

// 2) Style Dictionary builds
registerTokenTransforms(StyleDictionary);
await new StyleDictionary(createLightDictionaryConfig()).buildAllPlatforms();
await new StyleDictionary(createDarkDictionaryConfig()).buildAllPlatforms();

injectColorScheme('theme-light.css', 'light');
injectColorScheme('theme-dark.css', 'dark');

// 3) DTCG JSON artifacts: reference/theme split mirrors the CSS output
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const refFiles = readdirSync(resolve(TOKENS_DIR, 'src/ref'))
  .filter((file) => file.endsWith('.tokens.json'))
  .sort();
const reference = refFiles.reduce(
  (acc, file) => deepMerge(acc, readJson(resolve(TOKENS_DIR, 'src/ref', file))),
  {},
);
writeDtcg('tokens.dtcg.json', reference);
writeDtcg(
  'theme-light.dtcg.json',
  readJson(resolve(TOKENS_DIR, 'src/sys/light.tokens.json')),
);
writeDtcg(
  'theme-dark.dtcg.json',
  readJson(resolve(TOKENS_DIR, 'src/sys/dark.tokens.json')),
);

console.info('[tokens] done');
