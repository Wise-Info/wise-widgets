import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('wi-tag-group')
export class WiTagGroup extends LitElement {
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
    'wi-tag-group': WiTagGroup;
  }
}
