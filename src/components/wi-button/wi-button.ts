import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { createRef, type Ref, ref } from 'lit/directives/ref.js';

import type { TextTransform } from '#types';

import '../wi-icon/wi-icon';
import type {
  WiButtonElement,
  WiButtonIconPosition,
  WiButtonShape,
  WiButtonSize,
  WiButtonState,
  WiButtonTarget,
  WiButtonType,
  WiButtonUsage,
} from './types';

import buttonStyles from './wi-button.scss?inline';

export type ButtonEventKeys = {
  [K in keyof HTMLButtonElement]: K extends `on${string}` ? K : never;
}[keyof HTMLButtonElement] &
  string;

export const buttonEventKeys = Object.getOwnPropertyNames(
  HTMLButtonElement.prototype,
).filter((name) => name.startsWith('on')) as ButtonEventKeys[];

export type ButtonEvents = {
  // biome-ignore lint/suspicious/noExplicitAny: <>
  [K in ButtonEventKeys]?: HTMLButtonElement[K] extends (...args: any[]) => any
    ? HTMLButtonElement[K]
    : never;
};

@customElement('wi-button')
export class WiButton extends LitElement {
  @property({ type: String, reflect: true }) element: WiButtonElement | string =
    'button';
  @property({ type: String, reflect: true }) href?: string;
  @property({ type: String, reflect: true }) target?: WiButtonTarget | string;
  @property({ type: String, reflect: true }) type: WiButtonType | string =
    'button';
  @property({ type: String, reflect: true }) shape: WiButtonShape | string =
    'rounded';
  @property({ type: String, reflect: true }) size: WiButtonSize | string =
    'middle';
  @property({ type: String, reflect: true }) state: WiButtonState | string =
    'default';
  @property({ type: String, reflect: true }) usage: WiButtonUsage | string =
    'normal';
  @property({ type: Boolean, reflect: true }) block = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) autoFocus = false;

  @property({ type: String }) label = '';
  @property({ type: String }) icon?: string;
  @property({ type: String, attribute: 'icon-position' }) iconPosition?:
    | WiButtonIconPosition
    | string;
  @property({ type: Boolean, reflect: true, attribute: 'icon-only' }) iconOnly =
    false;
  @property({ type: String, reflect: true, attribute: 'text-transform' })
  textTransform?: TextTransform | string;

  @property({ type: Object }) events: ButtonEvents = {};

  private buttonRef: Ref<HTMLButtonElement> = createRef();

  private inheritedEvents: Map<ButtonEventKeys, EventListener> = new Map();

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
    const isAnchor = this.element === 'a' || !!this.href;
    const tooltip = this.hasSlotContent && this.label ? this.label : undefined;
    const accessibleLabel = this.iconOnly && this.label ? this.label : tooltip;

    // Internal classes that are easier mapped (for specific internal layout state)
    const contentClasses = classMap({
      'wi-button': true,
      'has-icon': !!this.icon || this.state === 'running',
      'icon-at-end': this.iconPosition === 'end',
    });

    const iconTemplate =
      this.icon || this.state === 'running'
        ? html`<wi-icon
            class="wi-button__icon ${this.state === 'running' ? 'running-icon' : ''}"
            icon=${this.state === 'running' ? 'e863' : this.icon}
            decorative="true"
          ></wi-icon>`
        : '';

    if (isAnchor) {
      return html`<a
          ${ref(this.buttonRef)}
          class=${contentClasses}
          href=${ifDefined(this.href)}
          target=${ifDefined(this.target)}
          title=${ifDefined(tooltip)}
          aria-label=${ifDefined(accessibleLabel)}
          part="button"
        >
          ${this.iconPosition !== 'end' ? iconTemplate : ''}
          <span class="wi-button__label" ?hidden=${this.iconOnly}>
            <slot @slotchange=${this.handleSlotChange}>${this.label}</slot>
          </span>
          ${this.iconPosition === 'end' ? iconTemplate : ''}
        </a>`;
    }

    return html`
      <button
        ${ref(this.buttonRef)}
        class=${contentClasses}
        type=${this.type === 'submit' || this.type === 'reset' ? this.type : 'button'}
        ?disabled=${this.disabled || this.state === 'disabled'}
        ?autofocus=${this.autoFocus}
        title=${ifDefined(tooltip)}
        aria-label=${ifDefined(accessibleLabel)}
        part="button"
      >
        ${this.iconPosition !== 'end' ? iconTemplate : ''}
        <span class="wi-button__label" ?hidden=${this.iconOnly}>
          <slot @slotchange=${this.handleSlotChange}>${this.label}</slot>
        </span>
        ${this.iconPosition === 'end' ? iconTemplate : ''}
      </button>
    `;
  }

  override connectedCallback() {
    super.connectedCallback();
    console.debug('WiButton Styles:', buttonStyles); // TODO
    this.captureEventAttributes();
  }

  private captureEventAttributes() {
    const attributes = Array.from(this.attributes);

    attributes.forEach((attr) => {
      if (buttonEventKeys.includes(attr.name as ButtonEventKeys)) {
        try {
          const handler = new Function('event', attr.value) as EventListener;
          this.inheritedEvents.set(attr.name as ButtonEventKeys, handler);
        } catch (e) {
          console.warn(`Failed to parse event handler for ${attr.name}:`, e);
        }
      }
    });
  }

  override updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);

    if (changedProperties.has('events')) {
      this.applyEvents();
    }
  }

  override firstUpdated() {
    this.applyEvents();
  }

  private applyEvents() {
    const button = this.buttonRef.value;
    if (!button) return;

    this.inheritedEvents.forEach((handler, eventName) => {
      button.addEventListener(eventName, handler);
    });

    Object.entries(this.events).forEach(([eventName, handler]) => {
      const normalizedEventName = eventName.startsWith('on')
        ? eventName.slice(2).toLowerCase()
        : eventName.toLowerCase();

      button.addEventListener(normalizedEventName, handler);
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    const button = this.buttonRef.value;
    if (!button) return;

    this.inheritedEvents.forEach((handler, eventName) => {
      button.removeEventListener(eventName, handler);
    });

    Object.entries(this.events).forEach(([eventName, handler]) => {
      const normalizedEventName = eventName.startsWith('on')
        ? eventName.slice(2).toLowerCase()
        : eventName.toLowerCase();

      button.removeEventListener(normalizedEventName, handler);
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button': WiButton;
  }
}
