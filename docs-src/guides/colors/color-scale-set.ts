import Color from 'colorjs.io';
import { css, html, LitElement } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  ColorScaleData,
  ColorScaleItem,
  ColorScaleResult,
  GlobalSettings,
} from './types.js';
import { SEED_FORMATS } from './types.js';
import {
  applyGamma,
  generateStepRange,
  getMaxChroma,
  nearest,
  revertGamma,
  roundN,
} from './utils.js';
import './color-palette.js';

@customElement('color-scale-set')
export class ColorScaleSet extends LitElement {
  @property({ type: Object }) scaleData!: ColorScaleData;
  @property({ type: Object }) globalSettings!: GlobalSettings;
  @state() private _containerWidth = 0;
  @state() private _isSettingsOpen = false;
  private _resizeObserver: ResizeObserver | null = null;

  connectedCallback() {
    super.connectedCallback();
    this._resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        this._containerWidth = entry.contentRect.width;
      }
    });
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    this._resizeObserver?.disconnect();
    super.disconnectedCallback();
  }

  static styles = css`
    :host {
      display: block;
      margin-bottom: var(--color-scale-set-margin-bottom, 48px);

      --color-scale-set-header-gap: 12px;
      --color-scale-set-header-margin-bottom: 16px;
      --color-scale-set-header-font-size: 20px;
      --color-scale-set-header-meta-font-size: 16px;
      --color-scale-set-controls-padding: 16px;
      --color-scale-set-controls-border-radius: 8px;
      --color-scale-set-controls-margin-bottom: 12px;
      --color-scale-set-controls-gap: 16px;
      --color-scale-set-controls-font-size: 13px;
    }
    .header {
      display: flex;
      align-items: center;
      gap: var(--color-scale-set-header-gap);
      margin-bottom: var(--color-scale-set-header-margin-bottom);
      font-size: var(--color-scale-set-header-font-size);
      font-family: var(--wi-font-serif, serif);
      color: #333;
    }
    .header span.meta {
       font-style: italic;
       font-size: var(--color-scale-set-header-meta-font-size);
       color: #666;
    }
    .header-actions {
      display: flex;
      gap: 8px;
    }
    .color-chip {
      display: inline-block;
      width: 16px;
      height: 16px;
      margin: 0 4px 4px;
      vertical-align: middle;
      border-radius: 2px;
    }
    .hex-val {
       font-weight: bold;
       font-family: monospace;
       font-style: italic;
    }
    .palette-container {
      display: grid;
      gap: 0;
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      width: 100%;
      border-radius: 4px;
      overflow: hidden;
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--color-scale-set-controls-gap);
      background: #f8f8f8;
      padding: var(--color-scale-set-controls-padding);
      border-radius: var(--color-scale-set-controls-border-radius);
      margin-bottom: var(--color-scale-set-controls-margin-bottom);
      font-size: var(--color-scale-set-controls-font-size);
    }
    .controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: flex-end;
    }
    .controls label {
       display: flex;
       flex-direction: column;
       gap: 4px;
       flex: 1;
       min-width: 120px;
    }
    .controls label.compact {
       flex: 0 0 auto;
       min-width: 80px;
    }
    .controls label.grow {
       flex: 2;
    }
    .controls input, .controls select {
       padding: 4px 8px;
       border: 1px solid #ddd;
       border-radius: 4px;
       height: 28px;
       box-sizing: border-box;
    }
    .controls input[readonly], .controls select:disabled, .controls input:disabled {
      background-color: #eee;
    }
    .controls label.row-layout {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    .controls label.auto-flex {
      flex: 0 0 auto;
    }
    .controls label.min-w-100 {
      min-width: 100px;
    }
    .controls label.min-w-60 {
      min-width: 60px;
    }
    .controls .flex-1 {
      flex: 1;
    }
    .controls .w-full {
      width: 100%;
    }
    .controls .w-200 {
      width: 200px;
    }
    .controls .w-100 {
      width: 100px;
    }
    .controls .w-80 {
      width: 80px;
    }
    .controls .nowrap {
      white-space: nowrap;
    }
    .controls .color-inputs {
      display: flex;
      gap: 4px;
    }
    .controls .input-source {
      flex: 2;
    }
    .steps-manual {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid #eee;
      line-height: 28px;
    }
    .steps-manual-title {
      font-weight: bold;
    }
    .steps-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .step-input {
      width: 60px;
    }
    .remove-btn, .clone-btn {
      padding: 4px 12px;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }
    .remove-btn {
      background: #ff4d4f;
    }
    .remove-btn:hover {
      background: #ff7875;
    }
    .clone-btn {
      background: #1890ff;
    }
    .clone-btn:hover:not(:disabled) {
      background: #40a9ff;
    }
    .clone-btn.dark {
      background: #333;
    }
    .clone-btn.dark:hover:not(:disabled) {
      background: #555;
    }
    .clone-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .error-msg {
      color: #ff4d4f;
      padding: 16px 0;
      font-style: italic;
    }
    .settings-bar {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }
    .settings-details {
      flex: 1;
    }
    .settings-summary {
      font-size: 12px;
      color: #666;
      cursor: pointer;
      padding: 8px 0;
    }
  `;

  private _copySCSSVars(calc: ColorScaleResult) {
    const scss = calc.items
      .map((item: ColorScaleItem) => {
        const alphaStr =
          item.alpha !== undefined && item.alpha !== 1
            ? ` / ${roundN(item.alpha, 4)}`
            : '';
        const oklch = `oklch(${roundN(item.oklchL * 100, 1)}% ${roundN(item.oklchC, 4)} ${roundN(item.oklchH, 2)}${alphaStr})`;
        return `$${this.scaleData.scaleName}-${roundN(item.step, 0)}: ${oklch}; /* ${item.hex} */;`;
      })
      .join('\n');
    navigator.clipboard.writeText(scss);
  }

  private _copyCSSVars(calc: ColorScaleResult) {
    const css = calc.items
      .map((item: ColorScaleItem) => {
        const alphaStr =
          item.alpha !== undefined && item.alpha !== 1
            ? ` / ${roundN(item.alpha, 4)}`
            : '';
        const oklch = `oklch(${roundN(item.oklchL * 100, 1)}% ${roundN(item.oklchC, 4)} ${roundN(item.oklchH, 2)}${alphaStr})`;
        return `--${this.scaleData.scaleName}-${roundN(item.step, 0)}: ${oklch}; /* ${item.hex} */;`;
      })
      .join('\n');
    navigator.clipboard.writeText(css);
  }

  private _copyJSONToken(calc: ColorScaleResult) {
    const settings = this.scaleData.useGlobalConfig
      ? this.globalSettings
      : this.scaleData;

    const tokens: Record<string, unknown> = {
      $extensions: {
        'wise-color-settings': {
          sourceColor: this.scaleData.sourceColor,
          sourceFormat: this.scaleData.sourceFormat,
          useGlobalConfig: this.scaleData.useGlobalConfig,
          swatchCount: settings.swatchCount,
          distributionType: settings.distributionType,
          gamma: settings.gamma,
          autoChromaScaling: settings.autoChromaScaling,
        },
      },
    };

    calc.items.forEach((item: ColorScaleItem) => {
      const alphaStr =
        item.alpha !== undefined && item.alpha !== 1
          ? ` / ${roundN(item.alpha, 4)}`
          : '';
      tokens[`${roundN(item.step, 0)}`] = {
        $type: 'color',
        $value: `oklch(${roundN(item.oklchL * 100, 1)}% ${roundN(item.oklchC, 4)} ${roundN(item.oklchH, 2)}${alphaStr})`,
        $extensions: {
          hex: item.hex,
          isSeed: !!item.isSeed,
        },
      };
    });

    const json = JSON.stringify(
      { [this.scaleData.scaleName]: tokens },
      null,
      2,
    );
    navigator.clipboard.writeText(json);
  }

  private _updateFormat(newFormat: 'hex' | 'oklch') {
    if (this.scaleData.sourceFormat === newFormat) return;

    // Attempt to convert current valid color to the new format
    const calc = this._getCalculatedColors();
    let newSourceColor = this.scaleData.sourceColor;

    if (calc) {
      if (newFormat === 'hex') {
        newSourceColor = calc.sourceHex;
      } else if (newFormat === 'oklch') {
        const { L, C, H, alpha } = calc.sourceOklch;
        const lStr = `${roundN(L * 100, 2)}%`;
        const cStr = roundN(C, 4).toString();
        const hStr = roundN(H, 2).toString();
        const aStr =
          alpha !== undefined && alpha !== 1 ? ` / ${roundN(alpha, 4)}` : '';
        newSourceColor = `oklch(${lStr} ${cStr} ${hStr}${aStr})`;
      }
    }

    this.scaleData = {
      ...this.scaleData,
      sourceFormat: newFormat,
      sourceColor: newSourceColor,
    };

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: this.scaleData,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _updateData(
    key: keyof ColorScaleData,
    value: string | number | boolean | number[],
  ) {
    const newData = { ...this.scaleData, [key]: value };

    // Special case: if we change swatchCount, automatically set distribution to 'even'
    if (key === 'swatchCount') {
      newData.distributionType = 'even';
    }

    // If we change swatchCount, range boundaries, or distributionType in 'even' mode, recalculate steps
    if (
      (key === 'swatchCount' ||
        key === 'rangeMin' ||
        key === 'rangeMax' ||
        key === 'distributionType') &&
      newData.distributionType === 'even'
    ) {
      newData.swatchSteps = generateStepRange(
        newData.rangeMin,
        newData.rangeMax,
        newData.swatchCount,
      );
    }

    this.scaleData = newData;
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: this.scaleData,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _updateStep(index: number, value: number) {
    const newSteps = [...this.scaleData.swatchSteps];
    newSteps[index] = value;
    this._updateData('swatchSteps', newSteps);
  }

  private _getCalculatedColors(): ColorScaleResult | null {
    try {
      let sourceL: number,
        sourceC: number,
        sourceH: number,
        sourceHex: string,
        sourceAlpha: number | undefined;

      if (this.scaleData.sourceFormat === 'hex') {
        const color = new Color(this.scaleData.sourceColor);
        const coords = color.to('oklch').coords;
        sourceL = coords[0] ?? 0;
        sourceC = coords[1] ?? 0;
        sourceH = coords[2] ?? 0;

        const inputTrim = this.scaleData.sourceColor.trim();
        const hasAlpha = inputTrim.length === 5 || inputTrim.length >= 9;
        sourceAlpha = hasAlpha ? color.alpha : undefined;

        sourceHex = color.to('srgb').toString({ format: 'hex' }).toUpperCase();
        if (hasAlpha && sourceHex.length === 7) {
          sourceHex += 'FF';
        }
      } else {
        const colorInput = this.scaleData.sourceColor.trim();
        const hasAlpha = colorInput.includes('/');
        let color: Color;

        if (!colorInput.startsWith('oklch(')) {
          const parts = colorInput
            .replace(/\//g, ' ')
            .split(/\s+/)
            .filter(Boolean);
          sourceL = parseFloat(parts[0]) / (parts[0].includes('%') ? 100 : 1);
          sourceC = parseFloat(parts[1]) || 0;
          sourceH = parseFloat(parts[2]) || 0;
          if (hasAlpha && parts[3]) {
            sourceAlpha = parts[3].includes('%')
              ? parseFloat(parts[3]) / 100
              : parseFloat(parts[3]);
          }
          color = new Color(
            'oklch',
            [sourceL, sourceC, sourceH],
            sourceAlpha !== undefined ? sourceAlpha : 1,
          );
        } else {
          color = new Color(colorInput);
          const coords = color.to('oklch').coords;
          sourceL = coords[0] ?? 0;
          sourceC = coords[1] ?? 0;
          sourceH = coords[2] ?? 0;
          sourceAlpha = hasAlpha ? color.alpha : undefined;
        }

        sourceHex = color.to('srgb').toString({ format: 'hex' }).toUpperCase();
        if (hasAlpha && sourceHex.length === 7) {
          sourceHex += Math.round((sourceAlpha ?? 1) * 255)
            .toString(16)
            .padStart(2, '0')
            .toUpperCase();
        }
      }

      const settings = this.scaleData.useGlobalConfig
        ? this.globalSettings
        : this.scaleData;

      const rawL = sourceL * 100;
      const L_reverted = revertGamma(rawL, settings.gamma);
      const { offset, index: seedIndex } = nearest(
        L_reverted,
        settings.swatchSteps,
      );
      const referenceMaxChroma = getMaxChroma(sourceL, sourceH);

      const items = settings.swatchSteps.map((stepValue, i) => {
        const adjustedL = applyGamma(stepValue + offset, settings.gamma);
        const currentMaxChroma = getMaxChroma(adjustedL / 100, sourceH);

        const finalC = settings.autoChromaScaling
          ? sourceC * (currentMaxChroma / referenceMaxChroma)
          : sourceC;

        const color = new Color(
          'oklch',
          [adjustedL / 100, finalC, sourceH],
          sourceAlpha !== undefined ? sourceAlpha : 1,
        );
        let hex = color
          .to('srgb', { inGamut: true })
          .toString({ format: 'hex' })
          .toUpperCase();

        if (sourceAlpha !== undefined && hex.length === 7) {
          hex += Math.round(sourceAlpha * 255)
            .toString(16)
            .padStart(2, '0')
            .toUpperCase();
        }

        return {
          step: stepValue,
          oklchL: adjustedL / 100,
          oklchC: finalC,
          oklchH: sourceH,
          alpha: sourceAlpha,
          hex,
          isSeed: i === seedIndex,
        };
      });

      const sourceColorObject = new Color('oklch', [sourceL, sourceC, sourceH]);
      const { r, g, b } = sourceColorObject.to('srgb');

      return {
        items,
        sourceHex,
        sourceOklch: { L: sourceL, C: sourceC, H: sourceH, alpha: sourceAlpha },
        sourceRgb: {
          R: Math.round((r ?? 0) * 255),
          G: Math.round((g ?? 0) * 255),
          B: Math.round((b ?? 0) * 255),
        },
      };
    } catch (e) {
      console.error('Color calculation error:', e);
      return null;
    }
  }

  render() {
    const calc = this._getCalculatedColors();
    const count = calc ? calc.items.length : 0;
    const minSwatchWidth = 80; // Approximate minimum width for a swatch to look good
    const fitsInOneRow = this._containerWidth >= count * minSwatchWidth;

    // If it doesn't fit in one row, we aim for 2 balanced rows
    const cols = fitsInOneRow ? count || 1 : Math.ceil(count / 2);
    const gridStyle = `grid-template-columns: repeat(${cols}, 1fr)`;
    const useGlobal = this.scaleData.useGlobalConfig;
    const settings = useGlobal ? this.globalSettings : this.scaleData;

    return html`
      <div class="color-scale-set">
        <div class="header">
          ${this.scaleData.scaleName} from tokens
          <span class="meta">( source: <div class="color-chip" style="background-color: ${calc ? calc.sourceHex : 'transparent'}"></div> <span class="hex-val">${calc ? calc.sourceHex : 'Invalid'}</span> )</span>
          <div class="header-actions">
            <button class="clone-btn dark" ?disabled="${!calc}" @click="${() => calc && this._copyCSSVars(calc)}">Copy CSS</button>
            <button class="clone-btn dark" ?disabled="${!calc}" @click="${() => calc && this._copySCSSVars(calc)}">Copy SCSS</button>
            <button class="clone-btn dark" ?disabled="${!calc}" @click="${() => calc && this._copyJSONToken(calc)}">Copy JSON</button>
            <button class="clone-btn" @click="${() => this.dispatchEvent(new CustomEvent('clone', { bubbles: true, composed: true }))}">Clone</button>
            <button class="remove-btn" @click="${() => {
              if (
                window.confirm(
                  'Are you sure you want to remove this color scale?',
                )
              ) {
                this.dispatchEvent(
                  new CustomEvent('remove', { bubbles: true, composed: true }),
                );
              }
            }}">Remove</button>
          </div>
        </div>

        <div class="settings-bar">
          <details class="settings-details" ?open="${this._isSettingsOpen || !calc}" @toggle="${(
            e: Event,
          ) => {
            this._isSettingsOpen = (e.target as HTMLDetailsElement).open;
          }}">
            <summary class="settings-summary">Edit Settings</summary>
            <div class="controls">
              <div class="controls-row">
                <label class="compact">Name: <input type="text" class="w-200" .value="${this.scaleData.scaleName}" @input="${(e: Event) => this._updateData('scaleName', (e.target as HTMLInputElement).value.toLowerCase())}" /></label>
                <label class="compact">Format:
                  <select class="w-100" @change="${(e: Event) => this._updateFormat((e.target as HTMLSelectElement).value as 'hex' | 'oklch')}">
                    ${SEED_FORMATS.map((f) => html`<option value="${f}" ?selected="${this.scaleData.sourceFormat === f}">${f}</option>`)}
                  </select>
                </label>
                <label class="grow">Source Color:
                  <div class="color-inputs">
                    <input type="text" class="input-source" .value="${this.scaleData.sourceColor}" @input="${(e: Event) => this._updateData('sourceColor', (e.target as HTMLInputElement).value.toUpperCase())}" />
                    ${
                      this.scaleData.sourceFormat === 'hex'
                        ? html`
                      <input type="text" class="w-100" readonly .value="L:${calc ? `${roundN(calc.sourceOklch.L * 100, 2)}%` : '-'}" />
                      <input type="text" class="w-100" readonly .value="C:${calc ? `${roundN(calc.sourceOklch.C, 4)}` : '-'}" />
                      <input type="text" class="w-100" readonly .value="H:${calc ? `${roundN(calc.sourceOklch.H, 2)}` : '-'}" />
                    `
                        : html`
                      <input type="text" class="w-100" readonly .value="R:${calc ? `${calc.sourceRgb?.R ?? '-'}` : '-'}" />
                      <input type="text" class="w-100" readonly .value="G:${calc ? `${calc.sourceRgb?.G ?? '-'}` : '-'}" />
                      <input type="text" class="w-100" readonly .value="B:${calc ? `${calc.sourceRgb?.B ?? '-'}` : '-'}" />
                    `
                    }
                    ${calc && calc.sourceOklch.alpha !== undefined ? html`<input type="text" class="w-100" readonly .value="A:${roundN(calc.sourceOklch.alpha, 4)}" />` : ''}
                  </div>
                </label>
              </div>

              <div class="controls-row">
                <label class="compact row-layout auto-flex">
                  <span class="nowrap">Use Global Config:</span>
                  <input type="checkbox" ?checked="${useGlobal}" @change="${(e: Event) => this._updateData('useGlobalConfig', (e.target as HTMLInputElement).checked)}" />
                </label>
                <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" ?readonly="${useGlobal}" .value="${settings.swatchCount}" @input="${(e: Event) => this._updateData('swatchCount', parseInt((e.target as HTMLInputElement).value, 10))}" /></label>
                <label class="min-w-100">Dist:
                  <select class="w-full" ?disabled="${useGlobal}" .value="${settings.distributionType}" @change="${(e: Event) => this._updateData('distributionType', (e.target as HTMLSelectElement).value)}">
                    <option value="even">Even</option>
                    <option value="manual">Manual</option>
                  </select>
                </label>
                <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" ?readonly="${useGlobal}" .value="${settings.gamma}" @input="${(e: Event) => this._updateData('gamma', parseFloat((e.target as HTMLInputElement).value))}" /></label>
                <label class="compact row-layout flex-1">
                  <span class="nowrap">Relative Chroma (C):</span>
                  <input type="checkbox" ?disabled="${useGlobal}" ?checked="${settings.autoChromaScaling}" @change="${(e: Event) => this._updateData('autoChromaScaling', (e.target as HTMLInputElement).checked)}" />
                </label>
              </div>

              <div class="steps-manual">
                <span class="steps-manual-title">Swatch Steps (L%): </span>
                <div class="steps-list">
                  ${settings.swatchSteps.map(
                    (s: number, i: number) => html`
                    <input type="number" class="step-input" ?readonly="${useGlobal || settings.distributionType === 'even'}" .value="${roundN(s, 1)}" @input="${(e: Event) => this._updateStep(i, parseFloat((e.target as HTMLInputElement).value))}" />
                  `,
                  )}
                </div>
              </div>
            </div>
          </details>
        </div>

        ${
          calc &&
          html`<div class="palette-container" style="${gridStyle}">
          ${calc.items.map(
            (item: ColorScaleItem) => html`
            <color-palette
              tokenID="${this.scaleData.scaleName}-${roundN(item.step, 0)}"
              .oklchL="${item.oklchL}"
              .oklchC="${item.oklchC}"
              .oklchH="${item.oklchH}"
              .alpha="${item.alpha}"
              .hex="${item.hex}"
              .isSeed="${!!item.isSeed}"
            />`,
          )}
        </div>`
        }
      </div>`;
  }
}
