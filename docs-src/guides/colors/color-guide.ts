import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import type { ColorScaleData, GlobalSettings } from './types.js';
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_SCALES,
  GAMMA_DEFAULT,
  GLOBAL_STORAGE_KEY,
  STORAGE_KEY,
} from './types.js';
import { generateStepRange, roundN } from './utils.js';
import './color-scale-set.js';
import colorGuideStyles from './color-guide.scss?inline';

@customElement('color-guide')
export class ColorGuide extends LitElement {
  @state() private scales: ColorScaleData[] = [];
  @state() private globalSettings: GlobalSettings = DEFAULT_GLOBAL_SETTINGS;
  @state() private _showGlobalConfig = false;

  constructor() {
    super();
    this._loadScales();
  }

  private _loadScales() {
    const stored = localStorage.getItem(STORAGE_KEY);
    const storedGlobal = localStorage.getItem(GLOBAL_STORAGE_KEY);

    if (storedGlobal) {
      try {
        this.globalSettings = JSON.parse(storedGlobal);
      } catch (e) {
        console.error('Failed to parse global settings', e);
      }
    }

    if (stored) {
      try {
        this.scales = JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse scales from localStorage', e);
        this.scales = [...DEFAULT_SCALES];
      }
    } else {
      this.scales = [...DEFAULT_SCALES];
    }

    if (this.scales.length === 0) {
      this.scales = [...DEFAULT_SCALES];
    }
  }

  private _saveScales() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.scales));
    localStorage.setItem(
      GLOBAL_STORAGE_KEY,
      JSON.stringify(this.globalSettings),
    );
  }

  private _updateGlobalSetting(
    key: keyof GlobalSettings,
    value: string | number | boolean | number[],
  ) {
    const newSettings = { ...this.globalSettings, [key]: value };

    if (key === 'swatchCount' && newSettings.distributionType === 'even') {
      newSettings.swatchSteps = generateStepRange(
        0,
        100,
        newSettings.swatchCount,
      );
    }
    if (key === 'distributionType' && value === 'even') {
      newSettings.swatchSteps = generateStepRange(
        0,
        100,
        newSettings.swatchCount,
      );
    }

    this.globalSettings = newSettings;
    this._saveScales();
  }

  private _updateGlobalStep(index: number, value: number) {
    const newSteps = [...this.globalSettings.swatchSteps];
    newSteps[index] = value;
    this._updateGlobalSetting('swatchSteps', newSteps);
  }

  static styles = css`
    ${unsafeCSS(colorGuideStyles)}
  `;

  private _addScale() {
    this.scales = [
      ...this.scales,
      {
        id: Math.random().toString(36).substr(2, 9),
        scaleName: 'new-scale',
        sourceFormat: 'hex',
        sourceColor: '#000000',
        swatchCount: 11,
        distributionType: 'even',
        swatchSteps: generateStepRange(0, 100, 11),
        rangeMin: 0,
        rangeMax: 100,
        gamma: GAMMA_DEFAULT,
        autoChromaScaling: false,
        useGlobalConfig: true,
      },
    ];
    this._saveScales();
  }

  private _handleScaleChange(index: number, newData: ColorScaleData) {
    const newScales = [...this.scales];
    newScales[index] = newData;
    this.scales = newScales;
    this._saveScales();
  }

  private _cloneScale(index: number) {
    const original = this.scales[index];
    const clone: ColorScaleData = {
      ...JSON.parse(JSON.stringify(original)),
      id: Math.random().toString(36).substr(2, 9),
      scaleName: `${original.scaleName} (cloned)`,
    };

    const newScales = [...this.scales];
    newScales.splice(index + 1, 0, clone);
    this.scales = newScales;
    this._saveScales();
  }

  private _removeScale(index: number) {
    this.scales = this.scales.filter((_, i) => i !== index);
    this._saveScales();
  }

  render() {
    return html`
      <div class="main-title">Colors</div>

      <div class="header-bar flex-row justify-between">
        <!-- space-between keeps header alignment clean if other items are added later -->
        <div></div>
        <div class="flex-row">
          <button class="btn btn-dark" @click="${() => {
            this._showGlobalConfig = !this._showGlobalConfig;
          }}">
            ${this._showGlobalConfig ? 'Hide' : 'Show'} Global Settings
          </button>
          <button class="btn btn-primary" @click="${this._addScale}">+ Add Color Scale</button>
        </div>
      </div>

      ${
        this._showGlobalConfig
          ? html`
            <div class="global-settings">
              <h3>Global Settings</h3>
              <div class="controls">
                <div class="controls-row">
                  <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" .value="${this.globalSettings.swatchCount}" @input="${(e: Event) => this._updateGlobalSetting('swatchCount', parseInt((e.target as HTMLInputElement).value, 10))}" /></label>
                  <label class="min-w-100">Dist:
                    <select class="w-full" .value="${this.globalSettings.distributionType}" @change="${(e: Event) => this._updateGlobalSetting('distributionType', (e.target as HTMLSelectElement).value)}">
                      <option value="even">Even</option>
                      <option value="manual">Manual</option>
                    </select>
                  </label>
                  <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" .value="${this.globalSettings.gamma}" @input="${(e: Event) => this._updateGlobalSetting('gamma', parseFloat((e.target as HTMLInputElement).value))}" /></label>
                  <label class="compact row-layout flex-1">
                    <span class="nowrap">Relative Chroma (C):</span>
                    <input type="checkbox" ?checked="${this.globalSettings.autoChromaScaling}" @change="${(e: Event) => this._updateGlobalSetting('autoChromaScaling', (e.target as HTMLInputElement).checked)}" />
                  </label>
                </div>
                <div class="steps-manual flex-wrap">
                  <span class="steps-manual-title">Swatch Steps (L%): </span>
                  <div class="flex-wrap">
                    ${this.globalSettings.swatchSteps.map(
                      (s: number, i: number) => html`
                      <input type="number" class="step-input" ?readonly="${this.globalSettings.distributionType === 'even'}" .value="${roundN(s, 1)}" @input="${(e: Event) => this._updateGlobalStep(i, parseFloat((e.target as HTMLInputElement).value))}" />
                    `,
                    )}
                  </div>
                </div>
              </div>
            </div>
          `
          : ''
      }

      <div class="sets">
        ${this.scales.map(
          (scale, index) => html`
          <color-scale-set
            .scaleData="${scale}"
            .globalSettings="${this.globalSettings}"
            @change="${(e: CustomEvent) => this._handleScaleChange(index, e.detail)}"
            @clone="${() => this._cloneScale(index)}"
            @remove="${() => this._removeScale(index)}" />
        `,
        )}
      </div>
    `;
  }
}
