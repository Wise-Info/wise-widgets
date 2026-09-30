import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import type { TextTransform } from '#types';

import '../wi-icon/wi-icon';
import type { WiIconProps } from '../wi-icon/types';

import { normalizeWiButtonProps } from './normalize';

import type {
  WiButtonElement,
  WiButtonIconPosition,
  WiButtonProps,
  WiButtonShape,
  WiButtonSize,
  WiButtonState,
  WiButtonTarget,
  WiButtonType,
  WiButtonUsage,
} from './types';
import { WiButtonDefaults } from './types';

import buttonStyles from './wi-button.scss?inline';

@customElement('wi-button')
export class WiButton extends LitElement {
  // Navigation
  @property({ type: String, reflect: true }) element: WiButtonElement | string =
    WiButtonDefaults.element;
  @property({ type: String, reflect: true }) href?: string;
  @property({ type: String, reflect: true }) target?: WiButtonTarget | string;

  // Appearance
  @property({ type: String, reflect: true }) type: WiButtonType | string =
    WiButtonDefaults.type;
  @property({ type: String, reflect: true }) shape: WiButtonShape | string =
    WiButtonDefaults.shape;
  @property({ type: String, reflect: true }) size: WiButtonSize | string =
    WiButtonDefaults.size;
  @property({ type: String, reflect: true }) state: WiButtonState | string =
    WiButtonDefaults.state;
  @property({ type: String, reflect: true }) usage: WiButtonUsage | string =
    WiButtonDefaults.usage;
  @property({ type: Boolean, reflect: true }) block: boolean =
    WiButtonDefaults.block;
  @property({ type: Boolean, reflect: true }) disabled: boolean =
    WiButtonDefaults.disabled;
  @property({ type: Boolean, reflect: true, attribute: 'autofocus' })
  autoFocus: boolean = WiButtonDefaults.autoFocus;

  // Content
  @property({ type: String }) label: string = WiButtonDefaults.label;
  @property({ type: String, reflect: true, attribute: 'text-transform' })
  textTransform?: TextTransform | string;

  // Form
  @property({ type: String }) value?: string;

  // Icon
  @property() icon?: WiButtonProps['icon'];
  @property({ type: String, attribute: 'icon-position' }) iconPosition?:
    | WiButtonIconPosition
    | string;
  @property({ type: Boolean, reflect: true, attribute: 'icon-only' })
  iconOnly: boolean = WiButtonDefaults.iconOnly;

  static styles = css`
    ${unsafeCSS(buttonStyles)}
  `;

  private hasSlotContent = false;

  private handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const nodes = slot.assignedNodes({ flatten: true });
    // Check if there is any text content or element node other than empty text
    this.hasSlotContent = nodes.some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && node.textContent?.trim() !== ''),
    );
    this.requestUpdate();
  }

  override render() {
    const props = normalizeWiButtonProps(
      {
        element: this.element,
        href: this.href,
        target: this.target,
        type: this.type,
        shape: this.shape,
        size: this.size,
        state: this.state,
        usage: this.usage,
        block: this.block,
        disabled: this.disabled,
        autoFocus: this.autoFocus,
        label: this.label,
        value: this.value,
        icon: this.icon,
        iconPosition: this.iconPosition,
        iconOnly: this.iconOnly,
        textTransform: this.textTransform,
      },
      { warn: false },
    );
    const isAnchor = props.element === 'a' || !!props.href;
    const tooltip =
      this.hasSlotContent && props.label ? props.label : undefined;
    const accessibleLabel =
      props.iconOnly && props.label ? props.label : tooltip;

    // Internal classes that are easier mapped (for specific internal layout state)
    const contentClasses = classMap({
      'wi-button': true,
      'has-icon': !!props.icon || props.state === 'running',
      'icon-at-end': props.iconPosition === 'end',
    });

    const iconTemplate = this.renderIcon(props.icon, props.state);
    const labelTemplate = this.renderLabel(props.label, props.iconOnly);
    const buttonContentTemplate = html`${iconTemplate}${labelTemplate}`;

    if (isAnchor) {
      return html`<a
        class=${contentClasses}
        href=${ifDefined(props.disabled ? undefined : props.href)}
        target=${ifDefined(props.target)}
        title=${ifDefined(tooltip)}
        aria-label=${ifDefined(accessibleLabel)}
        aria-disabled=${ifDefined(props.disabled ? 'true' : undefined)}
        part="button"
        @click=${this.handleClick}>
        ${buttonContentTemplate}
      </a>`;
    }

    return html`
      <button
        class=${contentClasses}
        type=${props.type === 'submit' || props.type === 'reset' ? props.type : 'button'}
        value=${ifDefined(props.value)}
        ?disabled=${props.disabled}
        ?autofocus=${props.autoFocus}
        title=${ifDefined(tooltip)}
        aria-label=${ifDefined(accessibleLabel)}
        part="button"
        @click=${this.handleClick}>
        ${buttonContentTemplate}
      </button>
    `;
  }

  private renderLabel(label: string, iconOnly: boolean) {
    return html`<span
      class="wi-button__label"
      ?hidden=${iconOnly}>
      <slot @slotchange=${this.handleSlotChange}>${label}</slot>
    </span>`;
  }

  private renderIcon(
    icon: WiButtonProps['icon'],
    state: WiButtonState | string,
  ) {
    if (!icon && state !== 'running') return null;
    const iconProps: Partial<WiIconProps> =
      typeof icon === 'object' && icon
        ? icon
        : { icon: typeof icon === 'string' ? icon : undefined };
    const codePoint = state === 'running' ? 'e863' : iconProps.icon;

    return html`<wi-icon
      class="wi-button__icon ${state === 'running' ? 'running-icon' : ''}"
      .icon=${codePoint ?? 'e88a'}
      .label=${iconProps.label}
      .decorative=${true}
      .size=${iconProps.size ?? 'inherit'}
      .weight=${iconProps.weight ?? '200'}></wi-icon>`;
  }

  private handleClick(event: MouseEvent) {
    const props = normalizeWiButtonProps(
      {
        element: this.element,
        href: this.href,
        label: this.label,
        value: this.value,
        disabled: this.disabled,
        state: this.state,
      },
      { warn: false },
    );

    if (props.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent('wi-button-click', {
        bubbles: true,
        composed: true,
        detail: {
          label: props.label,
          value: props.value,
          href: props.href,
        },
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button': WiButton;
  }
}
