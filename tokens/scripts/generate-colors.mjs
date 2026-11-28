#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
/**
 * Generate the color reference ramps from tokens/seeds.json.
 *
 * Output: tokens/src/ref/colors.tokens.json (DTCG-shaped, committed so diffs are reviewable).
 * The algorithm mirrors src/tokens/colors/colorSetTokenGenerator.ts (OKLCH + gamma + optional
 * chroma scaling). Parameters in seeds.json were recovered from the existing hand-written
 * colors.scss, so the first generated build is visually identical to the current library.
 */
import Color from 'colorjs.io';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOKENS_DIR = resolve(HERE, '..');
const SEEDS_PATH = resolve(TOKENS_DIR, 'seeds.json');
const OUT_PATH = resolve(TOKENS_DIR, 'src/ref/colors.tokens.json');

const round = (value, decimals = 0) => {
  const p = 10 ** decimals;
  return Math.round(value * p) / p;
};

/** Map a 0..100 lightness stop through the perceptual gamma curve. */
function gammaTransform(value, gamma) {
  const t = Math.max(0, Math.min(100, value)) / 100;
  return t ** gamma * 100;
}

function inverseGamma(value, gamma) {
  const t = Math.max(0, Math.min(100, value)) / 100;
  return t ** (1 / gamma) * 100;
}

function nearest(value, sorted) {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (sorted[mid] < value) lo = mid + 1;
    else hi = mid;
  }
  const left = lo - 1;
  const right = lo;
  const index =
    left >= 0 &&
    (right >= sorted.length ||
      Math.abs(sorted[left] - value) <= Math.abs(sorted[right] - value))
      ? left
      : right;
  return { nearest: sorted[index], offset: value - sorted[index], index };
}

/** Largest in-gamut chroma (sRGB) for a given OKLCH lightness/hue. */
function getMaxChroma(L, H) {
  let low = 0;
  let high = 1;
  while (high - low > 0.0005) {
    const mid = (low + high) / 2;
    const color = new Color('oklch', [L, mid, H]);
    if (color.inGamut('srgb')) low = mid;
    else high = mid;
  }
  return low;
}

const trimNumber = (value) =>
  Number(value)
    .toString()
    .replace(/^(-?\d+\.\d*?)0+$/, '$1')
    .replace(/\.$/, '');

/** DTCG color value as an OKLCH string (per project convention); HEX only in $extensions. */
function formatOklch(L, C, H) {
  const l = trimNumber(round(L * 100, 1));
  const c = trimNumber(round(C, 4));
  const h = trimNumber(round(H, 2));
  return `oklch(${l}% ${c} ${h})`;
}

export function generateColorRefs(
  seeds = JSON.parse(readFileSync(SEEDS_PATH, 'utf8')),
) {
  const steps = [...seeds.steps].sort((a, b) => a - b);
  const ref = {};
  for (const [hue, def] of Object.entries(seeds.hues)) {
    const seed = new Color(def.seed).to('oklch');
    const [seedL, seedC, seedH] = seed.coords;
    const H = seedH ?? 0;
    const { offset } = nearest(inverseGamma(seedL * 100, def.gamma), steps);
    const referenceMaxChroma = getMaxChroma(seedL, H);

    const group = {
      $description: `${hue} ramp generated from seed ${def.seed}`,
      $extensions: {
        'org.wise': {
          seed: def.seed,
          gamma: def.gamma,
          dynamicC: def.dynamicC,
        },
      },
    };

    for (const step of steps) {
      const adjustedL = gammaTransform(step + offset, def.gamma);
      const currentMaxChroma = getMaxChroma(adjustedL / 100, H);
      const chroma = def.dynamicC
        ? referenceMaxChroma > 0
          ? seedC * (currentMaxChroma / referenceMaxChroma)
          : 0
        : seedC;
      const color = new Color('oklch', [adjustedL / 100, chroma, H], 1);
      const hex = color
        .to('srgb', { inGamut: true })
        .toString({ format: 'hex' })
        .toUpperCase();
      group[String(step)] = {
        $value: formatOklch(adjustedL / 100, chroma, H),
        $extensions: { 'org.wise': { hex } },
      };
    }
    ref[hue] = group;
  }

  return {
    $description: 'Generated from tokens/seeds.json. Do not edit by hand.',
    color: {
      ref: {
        $type: 'color',
        ...ref,
      },
    },
  };
}

export function writeColorRefs() {
  const data = generateColorRefs();
  writeFileSync(OUT_PATH, `${JSON.stringify(data, null, 2)}\n`);
  const tokenCount = Object.values(data.color.ref).reduce(
    (sum, group) =>
      sum + Object.keys(group).filter((key) => !key.startsWith('$')).length,
    0,
  );
  console.info(
    `[tokens] wrote ${OUT_PATH.replace(`${process.cwd()}/`, '')} (${tokenCount} color refs)`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  writeColorRefs();
}
