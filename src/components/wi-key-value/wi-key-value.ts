import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-key-value')
export class WiKeyValue extends LitElement {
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
    'wi-key-value': WiKeyValue;
  }
}
