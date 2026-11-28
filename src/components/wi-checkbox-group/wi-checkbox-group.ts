import { css, html, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { renderPrompt, WiElement, type WiPropsResolved } from '#core';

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

  private readonly promptId = `wi-checkbox-group-prompt-${checkboxGroupId}`;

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
        .layout=${props.whole ? 'flex' : props.layout}
        .columns=${props.columns}
        .alignItems=${props.alignItems}
        .justifyContent=${props.justifyContent}
        .justifyItems=${props.justifyItems}
        .fullWidth=${props.fullWidth}
        .inline=${props.inline}
        .gap=${props.gap}
        .direction=${props.whole ? 'row' : props.direction}
        .wrap=${props.whole ? 'nowrap' : props.wrap}
        aria-invalid=${ifDefined(props.error ? 'true' : undefined)}
        aria-describedby=${ifDefined(props.prompt ? this.promptId : undefined)}
      >
        ${
          props.selectAll && props.options.length
            ? this.renderSelectAll(props, selectAll)
            : null
        }
        ${props.options.map((option, index) => this.renderOption(option, index, name, props))}
        <slot></slot>
      </wi-group>
      ${renderPrompt(props, this.promptId)}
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
    const selectable = props.options.filter((option) =>
      !props.optionsProps.disabled && !props.optionsProps.readOnly && !option.disabled && !option.readOnly,
    );
    const total = selectable.length;
    const selectedCount = selectable.filter((option) =>
      this.isChecked(option, props.value),
    ).length;
    return {
      checked: total > 0 && selectedCount === total,
      indeterminate: selectedCount > 0 && selectedCount < total,
    };
  }

  private renderSelectAll(
    props: Props,
    allState: { checked: boolean; indeterminate: boolean },
  ) {
    // Deliberately not given the group's `name`: it's a bulk-action control,
    // not one of the group's own options, and must not submit alongside them.
    return html`<wi-checkbox
      part="select-all"
      class="wi-checkbox-group__select-all"
      .label=${props.selectAllLabel}
      .readOnly=${props.readOnly || props.optionsProps.readOnly === true}
      .disabled=${props.disabled || !props.options.some((option) => !props.optionsProps.disabled && !props.optionsProps.readOnly && !option.disabled && !option.readOnly)}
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
      // Group `required` is surfaced via aria-required on the group itself
      // (see render()), not pushed onto every option: forcing it onto each
      // option would require every box to be ticked instead of at least one
      // value being selected.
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

    const isOptionDisabled = (option: Option) =>
      props.optionsProps.disabled === true || props.optionsProps.readOnly === true ||
      option.disabled === true || option.readOnly === true;

    // Disabled and read-only options retain their current selection.
    const next = props.options.reduce<OptionValue[]>((acc, option) => {
      const id = this.identityOf(option);
      if (id === undefined) return acc;
      const include = isOptionDisabled(option)
        ? this.isChecked(option, props.value)
        : checked;
      if (include) acc.push(id);
      return acc;
    }, []);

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
