import { css, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';

import { WiElement } from '#core';

import { wiDividerSpec } from './spec';

import dividerStyles from './wi-divider.scss?inline';

@customElement('wi-divider')
export class WiDivider extends WiElement(wiDividerSpec) {
  static override styles = css`
    ${unsafeCSS(dividerStyles)}
  `;

  override render() {
    const p = this.props;
    const ariaOrientation =
      p.direction === 'vertical' ? 'vertical' : 'horizontal';
    const hasLabel = p.label.length > 0;

    if (hasLabel) {
      return html`
        <div
          class="wi-divider wi-divider--with-label wi-divider--label-${p.labelPosition}"
          role="separator"
          aria-orientation=${ariaOrientation}
          aria-label=${p.label}
          part="root"
        >
          <span class="wi-divider__line"></span>
          <span class="wi-divider__label">${p.label}</span>
          <span class="wi-divider__line"></span>
        </div>
      `;
    }

    return html`
      <div
        class="wi-divider"
        role="separator"
        aria-orientation=${ariaOrientation}
        part="root"
      >
        <span class="wi-divider__line"></span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-divider': WiDivider;
  }
}
