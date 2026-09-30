import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

import '../wi-group/wi-group';
import '../wi-button/wi-button';
import { normalizeWiButtonGroupProps } from './normalize';
import type {
  WiButtonGroupItem,
  WiButtonGroupProps,
} from './types';
import { WiButtonGroupDefaults } from './types';
import type { WiButtonProps } from '../wi-button';
import styles from './wi-button-group.scss?inline';

@customElement('wi-button-group')
export class WiButtonGroup extends LitElement implements WiButtonGroupProps {
  static override styles = css`
    ${unsafeCSS(styles)}
  `;

  @property({ type: String }) label?: string;
  @property({ type: Boolean, reflect: true }) required: boolean =
    WiButtonGroupDefaults.required;
  @property({ type: Boolean, reflect: true }) inline: boolean =
    WiButtonGroupDefaults.inline;
  @property({ type: String, reflect: true }) gap: NonNullable<
    WiButtonGroupProps['gap']
  > = WiButtonGroupDefaults.gap;
  @property({ type: String, reflect: true }) direction: NonNullable<
    WiButtonGroupProps['direction']
  > = WiButtonGroupDefaults.direction;
  @property({ type: String, reflect: true }) justify: NonNullable<
    WiButtonGroupProps['justify']
  > = WiButtonGroupDefaults.justify;
  @property({ type: String, reflect: true }) wrap: NonNullable<
    WiButtonGroupProps['wrap']
  > = WiButtonGroupDefaults.wrap;
  @property({ attribute: false }) items: WiButtonGroupItem[] = [];
  @property({ attribute: false }) itemsProps: Partial<WiButtonProps> = {};
  @property({ type: Boolean, reflect: true }) whole: boolean =
    WiButtonGroupDefaults.whole;
  @property({ type: Boolean, reflect: true }) disabled: boolean =
    WiButtonGroupDefaults.disabled;

  override render() {
    const props = normalizeWiButtonGroupProps(
      {
        label: this.label,
        required: this.required,
        inline: this.inline,
        gap: this.gap,
        direction: this.direction,
        justify: this.justify,
        wrap: this.wrap,
        items: this.items,
        itemsProps: this.itemsProps,
        whole: this.whole,
        disabled: this.disabled,
      },
      { warn: false },
    );

    const groupClasses = classMap({
      'wi-button-group': true,
      'wi-button-group--whole': props.whole || props.gap === '0',
      'wi-button-group--disabled': props.disabled,
    });

    return html`
      <wi-group
        class=${groupClasses}
        .label=${props.label}
        .required=${props.required}
        .inline=${props.inline}
        .gap=${props.gap}
        .direction=${props.direction}
        .justify=${props.justify}
        .wrap=${props.wrap}
        part="group"
      >
        <slot>${props.items.map((item, index) => this.renderItem(item, index, props))}</slot>
      </wi-group>
    `;
  }

  private renderItem(
    item: WiButtonGroupItem,
    index: number,
    group: ReturnType<typeof normalizeWiButtonGroupProps>,
  ) {
    const merged = {
      ...group.itemsProps,
      ...item,
      disabled: group.disabled || group.itemsProps.disabled || item.disabled,
    };

    return html`<wi-button
      part="button"
      data-index=${index}
      data-id=${item.id ?? `button-${index}`}
      .element=${merged.element}
      .href=${merged.href}
      .target=${merged.target}
      .type=${merged.type}
      .shape=${merged.shape}
      .size=${merged.size}
      .state=${merged.state}
      .usage=${merged.usage}
      .block=${merged.block}
      .disabled=${merged.disabled}
      .autoFocus=${merged.autoFocus}
      .label=${merged.label}
      .value=${merged.value}
      .icon=${merged.icon}
      .iconPosition=${merged.iconPosition}
      .iconOnly=${merged.iconOnly}
      .textTransform=${merged.textTransform}
    ></wi-button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-button-group': WiButtonGroup;
  }
}
