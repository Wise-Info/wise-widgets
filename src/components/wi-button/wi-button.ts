import { css, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WiElement, type WiPropsResolved } from '#core';

import '../wi-icon/wi-icon';
import type { WiIconProps } from '../wi-icon/types';

import { wiButtonSpec } from './spec';

import buttonStyles from './wi-button.scss?inline';

type Props = WiPropsResolved<typeof wiButtonSpec>;

@customElement('wi-button')
export class WiButton extends WiElement(wiButtonSpec) {
  static override styles = css`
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
    const props = this.props;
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

  private renderIcon(icon: Props['icon'], state: Props['state']) {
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
    const props = this.props;

    if (props.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.emit('wi-button-click', {
      label: props.label,
      value: props.value,
      href: props.href,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button': WiButton;
  }
}
