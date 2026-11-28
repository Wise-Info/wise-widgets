import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { normalizeWiIconProps, resolveWiIconWeightValue } from './normalize';
import type {
  WiIconProps,
  WiIconSize,
  WiIconSizeToken,
  WiIconType,
  WiIconWeight,
  WiIconWeightToken,
} from './types';
import {
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconDefaults,
  WiIconPropEnum,
} from './types';
import styles from './wi-icon.scss?inline';

const decorativeConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === 'false') return false;
    return value !== null ? true : WiIconDefaults.decorative;
  },
  toAttribute(value: boolean): string {
    return value ? 'true' : 'false';
  },
};

const sizeConverter = {
  fromAttribute(value: string | null): WiIconSize {
    if (value == null) return WiIconDefaults.size;
    if ((WiIconPropEnum.size as readonly string[]).includes(value)) {
      return value as WiIconSizeToken;
    }

    const numericValue = Number(value);
    if (
      Number.isInteger(numericValue) &&
      numericValue >= WI_ICON_MIN_SIZE &&
      numericValue <= WI_ICON_MAX_SIZE
    ) {
      return numericValue;
    }

    return WiIconDefaults.size;
  },
  toAttribute(value: WiIconSize): string {
    return String(value);
  },
};

const weightConverter = {
  fromAttribute(value: string | null): WiIconWeight {
    if (value == null) return WiIconDefaults.weight;
    if ((WiIconPropEnum.weight as readonly string[]).includes(value)) {
      return value as WiIconWeightToken;
    }

    const numericValue = Number(value);
    if (
      Number.isInteger(numericValue) &&
      numericValue >= WI_ICON_MIN_WEIGHT &&
      numericValue <= WI_ICON_MAX_WEIGHT
    ) {
      return numericValue;
    }

    return WiIconDefaults.weight;
  },
  toAttribute(value: WiIconWeight): string {
    return String(value);
  },
};

@customElement('wi-icon')
export class WiIcon extends LitElement implements WiIconProps {
  static override styles = css`
    ${unsafeCSS(styles)}
  `;

  @property({ type: String, reflect: true }) type: WiIconType =
    WiIconDefaults.type;

  @property({ type: String, reflect: true }) icon: string = WiIconDefaults.icon;

  @property({ type: String }) label?: string;

  @property({
    reflect: true,
    converter: decorativeConverter,
  })
  decorative: boolean = WiIconDefaults.decorative;

  @property({ reflect: true, converter: sizeConverter }) size: WiIconSize =
    WiIconDefaults.size;

  @property({ reflect: true, converter: weightConverter }) weight: WiIconWeight =
    WiIconDefaults.weight;

  protected override willUpdate() {
    const props = normalizeWiIconProps(
      {
        type: this.type,
        icon: this.icon,
        label: this.label,
        decorative: this.decorative,
        size: this.size,
        weight: this.weight,
      },
      { warn: false },
    );

    if (typeof props.size === 'number') {
      this.style.setProperty('--wi-icon-size', `${props.size}px`);
    } else {
      this.style.removeProperty('--wi-icon-size');
    }

    if (typeof props.weight === 'number') {
      this.style.setProperty(
        '--wi-icon-weight',
        String(resolveWiIconWeightValue(props.weight)),
      );
    } else {
      this.style.removeProperty('--wi-icon-weight');
    }
  }

  override render() {
    const props = normalizeWiIconProps(
      {
        type: this.type,
        icon: this.icon,
        label: this.label,
        decorative: this.decorative,
        size: this.size,
        weight: this.weight,
      },
      { warn: false },
    );
    const glyph = String.fromCodePoint(Number.parseInt(props.icon, 16));
    const ariaHidden = props.decorative ? 'true' : undefined;
    const role = props.decorative ? undefined : 'img';

    return html`
      <span
        part="icon"
        class="wi-icon wi-icon--font"
        title=${ifDefined(props.label)}
        role=${ifDefined(role)}
        aria-label=${ifDefined(props.decorative ? undefined : props.label)}
        aria-hidden=${ifDefined(ariaHidden)}
      >${glyph}</span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-icon': WiIcon;
  }
}
