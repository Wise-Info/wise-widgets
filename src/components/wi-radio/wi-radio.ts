import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import '../wi-icon/wi-icon';
import { normalizeWiRadioProps } from './normalize';
import type {
  WiRadioIconPosition,
  WiRadioProps,
  WiRadioSize,
  WiRadioUsage,
  WiRadioValue,
} from './types';
import { WiRadioDefaults } from './types';
import styles from './wi-radio.scss?inline';

@customElement('wi-radio')
export class WiRadio extends LitElement {
  static override styles = css`
    ${unsafeCSS(styles)}
  `;

  @property({ type: String, reflect: true }) name?: string;
  @property({ attribute: false }) label?: string | number;
  @property({ attribute: false }) value?: WiRadioValue;
  @property({ type: Boolean, reflect: true }) checked: boolean =
    WiRadioDefaults.checked;
  @property({ type: Boolean, reflect: true }) required: boolean =
    WiRadioDefaults.required;
  @property({ type: Boolean, reflect: true, attribute: 'readonly' })
  readOnly: boolean = WiRadioDefaults.readOnly;
  @property({ type: Boolean, reflect: true }) disabled: boolean =
    WiRadioDefaults.disabled;
  @property({ type: String, reflect: true }) size: WiRadioSize | string =
    WiRadioDefaults.size;
  @property({ type: String, reflect: true }) usage: WiRadioUsage | string =
    WiRadioDefaults.usage;
  @property() icon?: WiRadioProps['icon'];
  @property({ type: String, attribute: 'icon-position' }) iconPosition?:
    | WiRadioIconPosition
    | string;
  @property({ type: Boolean, reflect: true, attribute: 'icon-only' })
  iconOnly: boolean = WiRadioDefaults.iconOnly;

  override render() {
    const props = normalizeWiRadioProps(
      {
        name: this.name,
        label: this.label,
        value: this.value,
        checked: this.checked,
        required: this.required,
        readOnly: this.readOnly,
        disabled: this.disabled,
        size: this.size,
        usage: this.usage,
        icon: this.icon,
        iconPosition: this.iconPosition,
        iconOnly: this.iconOnly,
      },
      { warn: false },
    );
    const label = props.label ?? props.value ?? '';
    const classes = classMap({
      'wi-radio': true,
      'icon-at-end': props.iconPosition === 'end',
      'icon-only': props.iconOnly,
    });

    return html`<label
      class=${classes}
      part="radio">
      <input
        part="input"
        class="wi-radio__input"
        type="radio"
        name=${ifDefined(props.name)}
        value=${String(props.value ?? '')}
        .checked=${props.checked}
        ?required=${props.required}
        ?disabled=${props.disabled}
        aria-disabled=${ifDefined(props.disabled ? 'true' : undefined)}
        @change=${this.handleChange} />
      <span
        part="control"
        class="wi-radio__control">
        <span
          part="symbol"
          class="wi-radio__symbol"></span>
        ${this.renderIcon(props.icon)}
        <span
          part="label"
          class="wi-radio__label">
          <slot>${label}</slot>
        </span>
      </span>
    </label>`;
  }

  private renderIcon(icon: WiRadioProps['icon']) {
    if (!icon) return null;
    const props = typeof icon === 'object' ? icon : { icon };
    return html`<wi-icon
      class="wi-radio__icon"
      .icon=${props.icon ?? 'e88a'}
      .decorative=${true}
      .size=${props.size ?? 'inherit'}
      .weight=${props.weight ?? '100'}></wi-icon>`;
  }

  private handleChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    this.checked = input.checked;
    const props = normalizeWiRadioProps(
      {
        name: this.name,
        label: this.label,
        value: this.value,
      },
      { warn: false },
    );

    this.dispatchEvent(
      new CustomEvent('wi-value-change', {
        bubbles: true,
        composed: true,
        detail: {
          name: props.name,
          value: props.value ?? input.value,
          label: props.label,
        },
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-radio': WiRadio;
  }
}
