import Color from 'colorjs.io';

/**
 * Token shape for generated color tokens.
 * `type` and `value` are required; other fields may be attached as metadata.
 */
export interface token {
  type: string;
  value: string;
  [key: string]: unknown;
}

/**
 * A set of tokens indexed by key (usually numeric shade values).
 */
export interface tokenSet {
  [key: string]: token;
}

/** Default gamma value used for perceptual lightness mapping. */
const GAMMA_DEFAULT = 0.618;

/**
 * Round a number to N decimal places.
 * @param value - number to round
 * @param N - number of decimal places (default 0)
 */
export const roundN = (value: number, N = 0): number =>
  Math.round(value * 10 ** N) / 10 ** N;

/**
 * Generate `num` evenly spaced values between `start` and `end` (inclusive).
 * Similar to numpy.linspace but returns rounded numbers to 4 decimal places.
 */
export const linspace = (
  start: number = 0,
  end: number = 100,
  num: number = 11,
): number[] => {
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isInteger(num)
  ) {
    throw new TypeError('Invalid arguments.');
  }
  if (num < 2) throw new RangeError('steps must be ≥ 2 to include both ends.');

  return Array.from(
    { length: num },
    (_, i) => Math.round((start + (end - start) * (i / (num - 1))) * 1e4) / 1e4,
  );
};

/**
 * Find the nearest value to `num` inside a sorted array `arr` using binary search.
 * Returns the nearest value, the offset (num - nearest), and the index in `arr`.
 */
export function nearest(
  num: number,
  arr: number[],
): { nearest: number; offset: number; index: number } {
  if (arr.length === 0) return { nearest: NaN, offset: NaN, index: -1 };

  let lo = 0;
  let hi = arr.length;

  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if ((arr[mid] as number) < num) lo = mid + 1;
    else hi = mid;
  }

  const lIdx = lo - 1;
  const rIdx = lo;

  const idx =
    lIdx >= 0 &&
    (rIdx >= arr.length ||
      Math.abs((arr[lIdx] as number) - num) <=
        Math.abs((arr[rIdx] as number) - num))
      ? lIdx
      : rIdx;

  const nearest = arr[idx] as number;
  return { nearest, offset: num - nearest, index: idx };
}

/**
 * Convert a hex color string to OKLCH coordinates.
 * Returns an object with L (0..1), C and H (degrees).
 * Throws if conversion yields null components.
 */
export function hexToOklch(hex: string): { L: number; C: number; H: number } {
  const [L, C, H] = new Color(hex).to('oklch').coords;
  if (L == null || C == null) {
    throw new Error('Color conversion to OKLCH returned null components.');
  }

  return { L, C, H: H ?? 0 };
}

/**
 * Convert OKLCH coordinates to an uppercase hex string in sRGB gamut.
 * `l` should be in 0..1 range.
 */
export function oklchToHex(l: number, c: number, h: number): string {
  const oklch = new Color('oklch', [l, c, h]);

  return oklch
    .to('srgb', { inGamut: true })
    .toString({ format: 'hex' })
    .toUpperCase();
}

/**
 * Convert a hex color to HSL coordinates. Returns H (deg), S and L (0..1).
 */
export function hexToHsl(hex: string): { H: number; S: number; L: number } {
  const [H, S, L] = new Color(hex).to('hsl').coords;
  if (S == null || L == null) {
    throw new Error('Color conversion to HSL returned null components.');
  }

  return { H: H ?? 0, S, L };
}

/**
 * Convert HSL coords back to a hex color string (sRGB gamut), H in degrees.
 */
export function hslToHex(h: number, s: number, l: number): string {
  const hsl = new Color('hsl', [h, s, l]);

  return hsl
    .to('srgb', { inGamut: true })
    .toString({ format: 'hex' })
    .toUpperCase();
}

/**
 * Find the maximum chroma for a given L and H such that the color stays in-gamut.
 * Uses a binary search between `low` and `high` with the specified `precision`.
 * `L` is expected in the OKLCH L domain (0..1).
 */
export function getMaxChroma(
  L: number,
  H: number,
  space = 'srgb',
  low = 0,
  high = 1,
  precision = 0.0005,
): number {
  while (high - low > precision) {
    const mid = (low + high) / 2;
    const color = new Color('oklch', [L, mid, H]);
    if (color.inGamut(space)) low = mid;
    else high = mid;
  }
  return low;
}

/**
 * Apply a gamma-like transform to a value inside [min, max].
 * This is used to map perceptual/lightness scales for token generation.
 */
export function gammaTransform(
  value: number,
  gamma: number = GAMMA_DEFAULT,
  { min = 0, max = 100 }: { min?: number; max?: number } = { min: 0, max: 100 },
): number {
  const clamped = Math.max(min, Math.min(max, value));
  const t = (clamped - min) / (max - min);
  const mapped = t ** gamma;
  return min + (max - min) * mapped;
}

/**
 * Inverse of `gammaTransform`.
 */
export function inverseGammaTransform(
  value: number,
  gamma: number = GAMMA_DEFAULT,
  { min = 0, max = 100 }: { min?: number; max?: number } = { min: 0, max: 100 },
): number {
  const clamped = Math.max(min, Math.min(max, value));
  const t = (clamped - min) / (max - min);
  const mapped = t ** (1 / gamma);
  return min + (max - min) * mapped;
}

/**
 * Default shade steps used when generating a token set.
 */
const DEFAULT_SET = [4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 96];

/**
 * Generate a set of color tokens from a seed color.
 *
 * Parameters:
 * - `seed`: a hex color string used as the base reference.
 * - `set`: an array of target lightness percentages (0..100) for tokens.
 * - `space`: 'oklch' or 'hsl' determines which color space to vary.
 * - `gamma`: gamma value for perceptual mapping of lightness.
 * - `dynamicC`: when true, scale chroma per-shade so colors stay in-gamut.
 *
 * Returns a `tokenSet` mapping each step in `set` to a color token object.
 */
export function colorSetTokenGenerator({
  seed,
  set = DEFAULT_SET,
  space = 'oklch',
  gamma = GAMMA_DEFAULT,
  dynamicC = false,
}: {
  seed: string;
  set?: number[];
  space?: 'oklch' | 'hsl';
  gamma?: number;
  dynamicC?: boolean;
}): tokenSet {
  const color = space === 'oklch' ? hexToOklch(seed) : hexToHsl(seed);

  // Convert the source L to the gamma-mapped domain used by our steps.
  const gammaL = color.L * (space === 'oklch' ? 100 : 1);
  const L = inverseGammaTransform(gammaL, gamma);

  // Find nearest step offset so the seed aligns to the provided `set` grid.
  const { offset } = nearest(L, set);

  // Reference chroma for the seed color (used when scaling chroma dynamically).
  const referenceMaxChroma = getMaxChroma(color.L, color.H);

  return set.reduce((acc, cur) => {
    const adjustedL = gammaTransform(cur + offset, gamma);

    const currentMaxChroma = getMaxChroma(adjustedL / 100, color.H);

    const hex =
      space === 'oklch'
        ? oklchToHex(
            adjustedL / 100,
            dynamicC
              ? (color as { L: number; C: number; H: number }).C *
                  (currentMaxChroma / referenceMaxChroma)
              : (color as { L: number; C: number; H: number }).C,
            color.H,
          )
        : hslToHex(
            color.H,
            (color as { H: number; S: number; L: number }).S,
            adjustedL,
          );

    acc[cur] = {
      type: 'color',
      value: hex,
      attributes: {
        L: cur,
        gammaL: roundN(adjustedL, 2),
        seed,
      },
    };

    return acc;
  }, {} as tokenSet);
}
