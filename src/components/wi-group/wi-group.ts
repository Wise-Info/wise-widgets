import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import '../wi-button/wi-button';
import '../wi-icon/wi-icon';
import '../wi-radio/wi-radio';
import { normalizeWiGroupProps } from './normalize';
import type {
  WiGroupDirection,
  WiGroupGap,
  WiGroupItem,
  WiGroupJustify,
  WiGroupProps,
  WiGroupWrap,
} from './types';
import { WiGroupDefaults } from './types';
import styles from './wi-group.scss?inline';

@customElement('wi-group')
export class WiGroup extends LitElement implements WiGroupProps {
  static override styles = css`
    ${unsafeCSS(styles)}
  `;

  @property({ type: String }) label?: string;
  @property({ type: Boolean, reflect: true }) required: boolean =
    WiGroupDefaults.required;
  @property({ type: Boolean, reflect: true }) inline: boolean =
    WiGroupDefaults.inline;
  @property({ type: String, reflect: true }) gap: WiGroupGap = WiGroupDefaults.gap;
  @property({ type: String, reflect: true }) direction: WiGroupDirection =
    WiGroupDefaults.direction;
  @property({ type: String, reflect: true }) justify: WiGroupJustify =
    WiGroupDefaults.justify;
  @property({ type: String, reflect: true }) wrap: WiGroupWrap = WiGroupDefaults.wrap;
  @property({ attribute: false }) items: WiGroupItem[] = [];

  override render() {
    const props = normalizeWiGroupProps(
      {
        label: this.label,
        required: this.required,
        inline: this.inline,
        gap: this.gap,
        direction: this.direction,
        justify: this.justify,
        wrap: this.wrap,
        items: this.items,
      },
      { warn: false },
    );

    return html`
      <div
        part="group"
        class=${classMap({
          'wi-group': true,
          'wi-group--required': props.required,
        })}
        role="group"
        aria-label=${ifDefined(props.label)}
      >
        ${props.label
          ? html`<span part="label" class="wi-group__label">${props.label}</span>`
          : null}
        <div part="inner" class="wi-group__inner">
          <slot>${this.renderItems(props.items)}</slot>
        </div>
      </div>
    `;
  }

  private renderItems(items: WiGroupItem[]) {
    return items.map((item, index) => this.renderItem(item, index));
  }

  private renderItem(item: WiGroupItem, index: number) {
    const key = item.id ?? `item-${index}`;

    if (item.kind === undefined || item.kind === 'text') {
      const textItem = item as Extract<WiGroupItem, { kind?: 'text' }>;

      return html`<span part="item text" class="wi-group__item" data-key=${key}>
        ${textItem.label}
      </span>`;
    }

    if (item.kind === 'icon') {
      const props = item.props ?? {};
      return html`<wi-icon
        part="item"
        class="wi-group__item"
        data-key=${key}
        .icon=${String(props.icon ?? 'e88a')}
        .label=${typeof props.label === 'string' ? props.label : undefined}
        .decorative=${typeof props.decorative === 'boolean' ? props.decorative : true}
      ></wi-icon>`;
    }

    if (item.kind === 'radio') {
      const props = item.props ?? {};
      return html`<wi-radio
        part="item"
        class="wi-group__item"
        data-key=${key}
        .label=${typeof props.label === 'string' || typeof props.label === 'number'
          ? props.label
          : ''}
        .value=${props.value}
        .checked=${props.checked === true}
        .disabled=${props.disabled === true}
      ></wi-radio>`;
    }

    const props = item.kind === 'button' ? (item.props ?? {}) : {};
    return html`<wi-button
      part="item"
      class="wi-group__item"
      data-key=${key}
      .label=${typeof props.label === 'string' ? props.label : ''}
      .icon=${typeof props.icon === 'string' ? props.icon : undefined}
      .type=${typeof props.type === 'string' ? props.type : 'button'}
      .usage=${typeof props.usage === 'string' ? props.usage : 'normal'}
      .disabled=${props.disabled === true}
    ></wi-button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-group': WiGroup;
  }
}
