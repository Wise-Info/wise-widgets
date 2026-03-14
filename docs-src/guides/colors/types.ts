export const GAMMA_DEFAULT = 0.618;
export const STORAGE_KEY = 'wise-widgets-color-scales';
export const GLOBAL_STORAGE_KEY = 'wise-widgets-global-settings';

export interface GlobalSettings {
  swatchCount: number;
  distributionType: 'even' | 'manual';
  gamma: number;
  autoChromaScaling: boolean;
  swatchSteps: number[];
}

export interface ColorScaleData {
  id: string;
  scaleName: string;
  sourceFormat: 'oklch' | 'hex';
  sourceColor: string;
  swatchCount: number;
  distributionType: 'even' | 'manual';
  swatchSteps: number[];
  rangeMin: number;
  rangeMax: number;
  gamma: number;
  autoChromaScaling: boolean;
  useGlobalConfig: boolean;
}

export interface ColorScaleItem {
  step: number;
  oklchL: number;
  oklchC: number;
  oklchH: number;
  alpha?: number;
  hex: string;
  isSeed?: boolean;
}

export interface ColorScaleResult {
  items: ColorScaleItem[];
  sourceHex: string;
  sourceOklch: { L: number; C: number; H: number; alpha?: number };
  sourceRgb?: { R: number; G: number; B: number };
}

export const SEED_FORMATS = ['oklch', 'hex'] as const;

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  swatchCount: 11,
  distributionType: 'manual',
  gamma: GAMMA_DEFAULT,
  autoChromaScaling: true,
  swatchSteps: [4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 96],
};

export const DEFAULT_SCALES: ColorScaleData[] = [
  {
    id: '1',
    scaleName: 'major',
    sourceFormat: 'hex',
    sourceColor: '#8854D0',
    swatchCount: 11,
    distributionType: 'manual',
    swatchSteps: [4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 96],
    rangeMin: 0,
    rangeMax: 100,
    gamma: GAMMA_DEFAULT,
    autoChromaScaling: true,
    useGlobalConfig: true,
  },
  {
    id: '2',
    scaleName: 'minor',
    sourceFormat: 'hex',
    sourceColor: '#778CA3',
    swatchCount: 11,
    distributionType: 'manual',
    swatchSteps: [4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 96],
    rangeMin: 0,
    rangeMax: 100,
    gamma: GAMMA_DEFAULT,
    autoChromaScaling: true,
    useGlobalConfig: true,
  },
];
