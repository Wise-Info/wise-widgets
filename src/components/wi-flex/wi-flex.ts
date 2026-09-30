import { html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';

import { WiElement } from '#core';

import { wiFlexSpec } from './spec';

import flexStyles from './wi-flex.scss?inline';

@customElement('wi-flex')
export class WiFlex extends WiElement(wiFlexSpec) {
  static override styles = unsafeCSS(flexStyles);

  override render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-flex': WiFlex;
  }
}
