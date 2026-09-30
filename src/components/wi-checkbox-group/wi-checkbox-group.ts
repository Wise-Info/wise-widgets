import { css, html, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WiElement, type WiPropsResolved } from '#core';

import '../wi-button/wi-button';
import '../wi-checkbox/wi-checkbox';
import '../wi-group/wi-group';

import { wiCheckboxGroupSpec } from './spec';

import groupStyles from './wi-checkbox-group.scss?inline';

type Props = WiPropsResolved<typeof wiCheckboxGroupSpec>;
type Option = Props['options'][number];
type OptionValue = string | number;

let checkboxGroupId = 0;

@customElement('wi-checkbox-group')
export class WiCheckboxGroup extends WiElement(wiCheckboxGroupSpec) {
  static override styles = css`
    ${unsafeCSS(groupStyles)}
  `;

  @state() private generatedName = `wi-checkbox-group-${++checkboxGroupId}`;

  override render() {
    const props = this.props;
    const name = props.name ?? this.generatedName;
    const buttonMode = Boolean(props.button);
    const selectAll = this.selectAllState(props);

    const classes = classMap({
      'wi-checkbox-group': true,
      'wi-checkbox-group--button': buttonMode,
      'wi-checkbox-group--whole': props.whole || props.gap === '0',
      'wi-checkbox-group--error': props.error,
      'wi-checkbox-group--disabled': props.disabled,
      'wi-checkbox-group--readonly': props.readOnly,
    });

    return html`
      <wi-group
        class=${classes}
        part="group"
        .label=${props.label}
        .required=${props.required}
        .inline=${props.inline}
        .gap=${props.gap}
        .direction=${props.direction}
        .justify=${props.justify}
        .wrap=${props.wrap}
        role="group"
        aria-label=${ifDefined(props.label)}
        aria-required=${ifDefined(props.required ? 'true' : undefined)}
      >
        <slot>
          ${
            props.selectAll && props.options.length
              ? this.renderSelectAll(props, name, selectAll)
              : null
          }
          ${props.options.map((option, index) => this.renderOption(option, index, name, props))}
        </slot>
      </wi-group>
      ${
        props.prompt
          ? html`<div
            part="prompt"
            class=${classMap({
              'wi-checkbox-group__prompt': true,
              [`wi-checkbox-group__prompt--${props.promptLevel ?? (props.error ? 'danger' : 'notice')}`]: true,
            })}>
            ${props.prompt}
          </div>`
          : null
      }
    `;
  }

  private identityOf(option: {
    value?: OptionValue;
    label?: string;
  }): OptionValue | undefined {
    return option.value ?? option.label;
  }

  private isChecked(
    option: { value?: OptionValue; label?: string },
    value: readonly OptionValue[],
  ): boolean {
    const id = this.identityOf(option);
    return id !== undefined && value.includes(id);
  }

  private selectAllState(props: Props) {
    const total = props.options.length;
    const selectedCount = props.options.filter((option) =>
      this.isChecked(option, props.value),
    ).length;
    return {
      checked: total > 0 && selectedCount === total,
      indeterminate: selectedCount > 0 && selectedCount < total,
    };
  }

  private renderSelectAll(
    props: Props,
    name: string,
    allState: { checked: boolean; indeterminate: boolean },
  ) {
    return html`<wi-checkbox
      part="select-all"
      class="wi-checkbox-group__select-all"
      .name=${name}
      .label=${props.selectAllLabel}
      .readOnly=${props.readOnly || props.optionsProps.readOnly === true}
      .disabled=${props.disabled || props.optionsProps.disabled === true}
      .indeterminate=${allState.indeterminate}
      .checked=${allState.checked}
      @wi-value-change=${(event: CustomEvent<{ checked: boolean }>) => {
        event.stopPropagation();
        this.handleSelectAll(event.detail.checked);
      }}
    ></wi-checkbox>`;
  }

  private renderOption(
    option: Option,
    index: number,
    name: string,
    props: Props,
  ) {
    const merged = {
      ...props.optionsProps,
      ...option,
      name,
      required: props.required,
      readOnly:
        props.readOnly || props.optionsProps.readOnly || option.readOnly,
      disabled:
        props.disabled || props.optionsProps.disabled || option.disabled,
    };
    const value = this.identityOf(merged);
    const checked = this.isChecked(merged, props.value);

    if (props.button) {
      const buttonConfig = typeof props.button === 'object' ? props.button : {};
      return html`<wi-button
        part="button"
        data-index=${index}
        .label=${String(merged.label ?? value ?? '')}
        .value=${value !== undefined ? String(value) : undefined}
        .type=${checked ? 'major' : 'minor'}
        .shape=${buttonConfig.shape ?? 'rounded'}
        .size=${merged.size ?? 'middle'}
        .usage=${merged.usage ?? 'normal'}
        .icon=${merged.icon}
        .iconOnly=${merged.iconOnly}
        .iconPosition=${merged.iconPosition}
        .disabled=${merged.disabled || merged.readOnly}
        @wi-button-click=${() => this.toggleValue(value)}
      ></wi-button>`;
    }

    return html`<wi-checkbox
      part="checkbox"
      data-index=${index}
      .name=${name}
      .label=${merged.label}
      .value=${value}
      .checked=${checked}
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
        this.toggleValue(value);
      }}
    ></wi-checkbox>`;
  }

  private toggleValue(optionValue: OptionValue | undefined) {
    const props = this.props;
    if (props.disabled || props.readOnly || optionValue === undefined) return;

    const current = props.value;
    const index = current.indexOf(optionValue);
    const next =
      index > -1
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue];

    this.value = next;
    this.emit('wi-value-change', {
      name: props.name ?? this.generatedName,
      value: next,
    });
  }

  private handleSelectAll(checked: boolean) {
    const props = this.props;
    if (props.disabled || props.readOnly) return;

    const next = checked
      ? (props.options
          .filter((option) => !option.disabled)
          .map((option) => this.identityOf(option))
          .filter((v): v is OptionValue => v !== undefined) as OptionValue[])
      : [];

    this.value = next;
    this.emit('wi-value-change', {
      name: props.name ?? this.generatedName,
      value: next,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-checkbox-group': WiCheckboxGroup;
  }
}
