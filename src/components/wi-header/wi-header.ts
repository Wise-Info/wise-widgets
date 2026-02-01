import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-header')
export class WiHeader extends LitElement {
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
    'wi-header': WiHeader;
  }
}
