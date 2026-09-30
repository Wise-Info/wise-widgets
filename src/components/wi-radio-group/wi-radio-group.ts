import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import '../wi-button/wi-button';
import '../wi-group/wi-group';
import '../wi-radio/wi-radio';
import type { WiRadioProps, WiRadioValue } from '../wi-radio';
import { normalizeWiRadioGroupProps } from './normalize';
import type {
  WiRadioGroupButton,
  WiRadioGroupItem,
  WiRadioGroupProps,
} from './types';
import { WiRadioGroupDefaults } from './types';
import styles from './wi-radio-group.scss?inline';

let radioGroupId = 0;

@customElement('wi-radio-group')
export class WiRadioGroup extends LitElement implements WiRadioGroupProps {
  static override styles = css`
    ${unsafeCSS(styles)}
  `;

  @property({ type: String }) label?: string;
  @property({ type: String }) name?: string;
  @property({ attribute: false }) value?: WiRadioValue;
  @property({ type: Boolean, reflect: true }) required: boolean =
    WiRadioGroupDefaults.required;
  @property({ type: Boolean, reflect: true, attribute: 'readonly' })
  readOnly: boolean = WiRadioGroupDefaults.readOnly;
  @property({ type: Boolean, reflect: true }) disabled: boolean =
    WiRadioGroupDefaults.disabled;
  @property({ type: Boolean, reflect: true }) inline: boolean =
    WiRadioGroupDefaults.inline;
  @property({ type: String, reflect: true }) gap: NonNullable<
    WiRadioGroupProps['gap']
  > = WiRadioGroupDefaults.gap;
  @property({ type: String, reflect: true }) direction: NonNullable<
    WiRadioGroupProps['direction']
  > = WiRadioGroupDefaults.direction;
  @property({ type: String, reflect: true }) justify: NonNullable<
    WiRadioGroupProps['justify']
  > = WiRadioGroupDefaults.justify;
  @property({ type: String, reflect: true }) wrap: NonNullable<
    WiRadioGroupProps['wrap']
  > = WiRadioGroupDefaults.wrap;
  @property({ attribute: false }) items: WiRadioGroupItem[] = [];
  @property({ attribute: false }) itemsProps: Partial<WiRadioProps> = {};
  @property({ attribute: false }) button: WiRadioGroupButton =
    WiRadioGroupDefaults.button;
  @property({ type: Boolean, reflect: true }) whole: boolean =
    WiRadioGroupDefaults.whole;
  @property({ type: Boolean, reflect: true }) error: boolean =
    WiRadioGroupDefaults.error;
  @property({ type: String }) prompt?: string;

  @state() private generatedName = `wi-radio-group-${++radioGroupId}`;

  override render() {
    const props = normalizeWiRadioGroupProps(
      {
        label: this.label,
        name: this.name,
        value: this.value,
        required: this.required,
        readOnly: this.readOnly,
        disabled: this.disabled,
        inline: this.inline,
        gap: this.gap,
        direction: this.direction,
        justify: this.justify,
        wrap: this.wrap,
        items: this.items,
        itemsProps: this.itemsProps,
        button: this.button,
        whole: this.whole,
        error: this.error,
        prompt: this.prompt,
      },
      { warn: false },
    );
    const name = props.name ?? this.generatedName;
    const buttonMode = Boolean(props.button);
    const classes = classMap({
      'wi-radio-group': true,
      'wi-radio-group--button': buttonMode,
      'wi-radio-group--whole': props.whole || props.gap === '0',
      'wi-radio-group--error': props.error,
      'wi-radio-group--disabled': props.disabled,
      'wi-radio-group--readonly': props.readOnly,
    });

    return html`
      <wi-group
        class=${classes}
        .label=${props.label}
        .required=${props.required}
        .inline=${props.inline}
        .gap=${props.gap}
        .direction=${props.direction}
        .justify=${props.justify}
        .wrap=${props.wrap}
        role="radiogroup"
        aria-label=${ifDefined(props.label)}
        aria-required=${ifDefined(props.required ? 'true' : undefined)}
      >
        <slot>${props.items.map((item, index) => this.renderItem(item, index, name, props))}</slot>
      </wi-group>
      ${
        props.prompt
          ? html`<div part="prompt" class="wi-radio-group__prompt">${props.prompt}</div>`
          : null
      }
    `;
  }

  private renderItem(
    item: WiRadioGroupItem,
    index: number,
    name: string,
    group: ReturnType<typeof normalizeWiRadioGroupProps>,
  ) {
    const merged = {
      ...group.itemsProps,
      ...item,
      name,
      // Group `required` is surfaced via aria-required on the group itself
      // (see render()), not pushed onto every item.
      readOnly: group.readOnly || group.itemsProps.readOnly || item.readOnly,
      disabled: group.disabled || group.itemsProps.disabled || item.disabled,
    };
    const optionValue = merged.value ?? merged.label ?? index;
    const checked =
      group.value !== undefined ? group.value === optionValue : merged.checked;

    if (group.button) {
      const buttonConfig = typeof group.button === 'object' ? group.button : {};
      return html`<wi-button
        part="button"
        data-index=${index}
        data-id=${item.id ?? `radio-${index}`}
        .label=${String(merged.label ?? optionValue)}
        .value=${String(optionValue)}
        .type=${checked ? 'major' : 'minor'}
        .shape=${buttonConfig.shape ?? 'rounded'}
        .size=${buttonConfig.size ?? merged.size ?? 'middle'}
        .usage=${merged.usage ?? 'normal'}
        .icon=${merged.icon}
        .iconOnly=${merged.iconOnly}
        .iconPosition=${merged.iconPosition}
        .disabled=${merged.disabled || merged.readOnly}
        @wi-button-click=${() => this.selectValue(optionValue, merged.label)}
      ></wi-button>`;
    }

    return html`<wi-radio
      part="radio"
      data-index=${index}
      data-id=${item.id ?? `radio-${index}`}
      .name=${name}
      .label=${merged.label}
      .value=${optionValue}
      .checked=${Boolean(checked)}
      .required=${merged.required}
      .readOnly=${merged.readOnly}
      .disabled=${merged.disabled}
      .size=${merged.size}
      .usage=${merged.usage}
      .icon=${merged.icon}
      .iconPosition=${merged.iconPosition}
      .iconOnly=${merged.iconOnly}
      @wi-value-change=${(event: CustomEvent) => {
        event.stopPropagation();
        this.selectValue(optionValue, merged.label);
      }}
    ></wi-radio>`;
  }

  private selectValue(value: WiRadioValue, label?: string | number) {
    if (this.disabled || this.readOnly) return;
    this.value = value;
    this.dispatchEvent(
      new CustomEvent('wi-value-change', {
        bubbles: true,
        composed: true,
        detail: {
          name: this.name ?? this.generatedName,
          value,
          label,
        },
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-radio-group': WiRadioGroup;
  }
}
