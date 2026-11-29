import { css, html, nothing, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';

import { WiElement } from '#core';

import { wiKeyValueSpec } from './spec';
import keyValueStyles from './wi-key-value.scss?inline';

/** @slot - Rich value content, such as a link. */
@customElement('wi-key-value')
export class WiKeyValue extends WiElement(wiKeyValueSpec) {
  static override styles = css`
    ${unsafeCSS(keyValueStyles)}
  `;

  @state() private hasSlottedValue = false;

  private readonly contentObserver = new MutationObserver((records) => {
    if (
      records.some(
        ({ target }) => target === this || target.parentNode === this,
      )
    ) {
      this.syncSlottedValue();
    }
  });

  override connectedCallback() {
    super.connectedCallback();
    this.syncSlottedValue();
    this.contentObserver.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributeFilter: ['slot'],
    });
  }

  override disconnectedCallback() {
    this.contentObserver.disconnect();
    super.disconnectedCallback();
  }

  private syncSlottedValue() {
    this.hasSlottedValue = Array.from(this.childNodes).some((node) =>
      node instanceof Element
        ? !node.getAttribute('slot')
        : node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim(),
    );
  }

  override render() {
    const { direction, label, value } = this.props;
    const fallback = value == null || value === '' ? '—' : value;
    const slotted = this.hasSlottedValue;

    return html`
      <dl class=${direction}>
        <dt>${label}</dt>
        <dd><slot ?hidden=${!slotted}></slot>${slotted ? nothing : fallback}</dd>
      </dl>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-key-value': WiKeyValue;
  }
}
