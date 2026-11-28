import Color from 'colorjs.io';
import { GAMMA_DEFAULT } from './types.js';

export function roundN(value: number, N = 0): number {
  return Math.round(value * 10 ** N) / 10 ** N;
}

export function generateStepRange(start = 0, end = 100, num = 11): number[] {
  if (num < 2) return [start];
  return Array.from(
    { length: num },
    (_, i) => Math.round((start + (end - start) * (i / (num - 1))) * 1e4) / 1e4,
  );
}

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
  const val = arr[idx] as number;
  return { nearest: val, offset: num - val, index: idx };
}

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

export function applyGamma(
  value: number,
  gamma: number = GAMMA_DEFAULT,
  { min = 0, max = 100 }: { min?: number; max?: number } = { min: 0, max: 100 },
): number {
  const clamped = Math.max(min, Math.min(max, value));
  const t = (clamped - min) / (max - min);
  const mapped = t ** gamma;
  return min + (max - min) * mapped;
}

export function revertGamma(
  value: number,
  gamma: number = GAMMA_DEFAULT,
  { min = 0, max = 100 }: { min?: number; max?: number } = { min: 0, max: 100 },
): number {
  const clamped = Math.max(min, Math.min(max, value));
  const t = (clamped - min) / (max - min);
  const mapped = t ** (1 / gamma);
  return min + (max - min) * mapped;
}
