import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-icon')
export class WiIcon extends LitElement {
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
    'wi-icon': WiIcon;
  }
}
