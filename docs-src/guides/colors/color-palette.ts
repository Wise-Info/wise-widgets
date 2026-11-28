import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import colorPaletteStyles from './color-palette.scss?inline';
import { roundN } from './utils.js';

@customElement('color-palette')
export class ColorPalette extends LitElement {
  @property({ type: String }) tokenID = '';
  @property({ type: Number }) oklchL = 0;
  @property({ type: Number }) oklchC = 0;
  @property({ type: Number }) oklchH = 0;
  @property({ type: Number }) alpha?: number;
  @property({ type: String }) hex = '';
  @property({ type: Boolean }) isSeed = false;

  static styles = css`
    ${unsafeCSS(colorPaletteStyles)}
  `;
  private _copyToClipboard(text: string, _type: string) {
    navigator.clipboard.writeText(text);
  }

  render() {
    const textColor =
      this.oklchL > 60 || (this.oklchL > 0.6 && this.oklchL <= 1)
        ? 'black'
        : 'white';
    const bgColor =
      this.hex || `oklch(${this.oklchL}% ${this.oklchC} ${this.oklchH})`;
    const lightnessDisplay = roundN(
      this.oklchL * (this.oklchL <= 1 ? 100 : 1),
      2,
    );

    // Construct OKLCH value with alpha if present
    let oklchValue = `oklch(${lightnessDisplay}% ${roundN(this.oklchC, 4)} ${roundN(
      this.oklchH,
      2,
    )}`;

    if (this.alpha !== undefined && this.alpha !== 1) {
      oklchValue = `oklch(${lightnessDisplay}% ${roundN(this.oklchC, 4)} ${roundN(
        this.oklchH,
        2,
      )} / ${roundN(this.alpha, 4)})`;
    }

    return html`
      <div
        class="swatch ${this.isSeed ? 'is-seed' : ''}"
        style="background-color: ${bgColor}; color: ${textColor}"
      >
        <button class="token" title="Click to copy CSS variable" @click="${() =>
          this._copyToClipboard(`--${this.tokenID}`, 'CSS variable')}">
          --${this.tokenID}
        </button>
        <button class="oklch" title="Click to copy OKLCH" @click="${() =>
          this._copyToClipboard(oklchValue, 'OKLCH')}">
          <div>L: ${lightnessDisplay}%</div>
          <div>C: ${roundN(this.oklchC, 4)}</div>
          <div>H: ${roundN(this.oklchH, 2)}</div>
          ${this.alpha !== undefined && this.alpha !== 1 ? html`<div>A: ${roundN(this.alpha, 4)}</div>` : ''}
        </button>
        <button class="hex" title="Click to copy HEX" @click="${() =>
          this._copyToClipboard(this.hex, 'HEX')}">
          ${this.hex}
        </button>
      </div>
    `;
  }
}
