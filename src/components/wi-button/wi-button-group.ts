import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-button-group')
export class WiButtonGroup extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
    }
  `;

  override render() {
    return html``;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button-group': WiButtonGroup;
  }
}
