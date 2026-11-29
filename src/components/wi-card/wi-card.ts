import { html, LitElement, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';

import cardStyles from './wi-card.scss?inline';

/**
 * A surface for grouping related content.
 * @slot - Main card content.
 * @slot header - Optional heading or introductory content.
 * @slot footer - Optional actions or supporting content.
 */
@customElement('wi-card')
export class WiCard extends LitElement {
  static override styles = unsafeCSS(cardStyles);

  private updateOptionalSlot(event: Event) {
    const slot = event.currentTarget as HTMLSlotElement;
    slot.hidden = slot.assignedElements().length === 0;
  }

  override render() {
    return html`
      <slot name="header" hidden @slotchange=${this.updateOptionalSlot}></slot>
      <slot></slot>
      <slot name="footer" hidden @slotchange=${this.updateOptionalSlot}></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-card': WiCard;
  }
}
