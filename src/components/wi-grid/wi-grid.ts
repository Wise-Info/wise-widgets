import { html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import { WiElement } from '#core';
import { wiGridSpec } from './spec';
import styles from './wi-grid.scss?inline';

@customElement('wi-grid')
export class WiGrid extends WiElement(wiGridSpec) {
  static override styles = unsafeCSS(styles);
  override render() { return html`<slot></slot>`; }
}

declare global {
  interface HTMLElementTagNameMap { 'wi-grid': WiGrid; }
}
