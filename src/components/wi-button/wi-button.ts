import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ref, createRef, type Ref } from 'lit/directives/ref.js';

export type ButtonEventKeys = {
  [K in keyof HTMLButtonElement]: K extends `on${string}` ? K : never;
}[keyof HTMLButtonElement] &
  string;

export const buttonEventKeys = Object.getOwnPropertyNames(HTMLButtonElement.prototype).filter(
  (name) => name.startsWith('on'),
) as ButtonEventKeys[];

export type ButtonEvents = {
  [K in ButtonEventKeys]?: HTMLButtonElement[K] extends (...args: any[]) => any
    ? HTMLButtonElement[K]
    : never;
};

@customElement('wi-button')
export class WiButton extends LitElement {
  @property({ type: String }) label = 'Button';

  @property({ type: Object }) events: ButtonEvents = {};

  private buttonRef: Ref<HTMLButtonElement> = createRef();
  private inheritedEvents: Map<ButtonEventKeys, EventListener> = new Map();

  static override styles = css`
    :host {
      display: inline-block;
    }
    button {
    }
  `;

  override connectedCallback() {
    super.connectedCallback();
    this.captureEventAttributes();
  }

  private captureEventAttributes() {
    const attributes = Array.from(this.attributes);

    attributes.forEach((attr) => {
      if (attr.name in buttonEventKeys) {
        const eventName = attr.name.slice(2).toLowerCase();

        // Try to get the function from the parent scope
        // This handles inline event handlers like onclick="handler()"
        try {
          const handler = new Function('event', attr.value) as EventListener;
          this.inheritedEvents.set(attr.name as ButtonEventKeys, handler);
        } catch (e) {
          console.warn(`Failed to parse event handler for ${attr.name}:`, e);
        }
      }
    });
  }

  override updated(changedProperties: Map<string, any>) {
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

  private onClick = () => {
    this.dispatchEvent(new CustomEvent('onClick', { bubbles: true, composed: true }));
  };

  override render() {
    return html`<button ${ref(this.buttonRef)}>${this.label}</button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button': WiButton;
  }
}
