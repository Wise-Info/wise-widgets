import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-pagination')
export class WiPagination extends LitElement {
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
    'wi-pagination': WiPagination;
  }
}
