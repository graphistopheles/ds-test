// Adaptador Angular sobre specs/components/select.spec.json (specs/requirements/select.a11y.md).
// Compatible con formularios reactivos y template-driven (ControlValueAccessor). Las opciones se proyectan:
//   <ds-select label="Plan" name="plan" size="sm" [formControl]="plan"><option value="full">Full gas</option></ds-select>
import { ChangeDetectionStrategy, Component, computed, forwardRef, input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { select as selectClasses, cx, icons, type SelectContract } from '@ds/core';

let next = 0;

@Component({
  selector: 'ds-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DsSelectComponent), multi: true }],
  template: `
    <div [class]="rootClass()">
      <label [class]="c().label" [attr.for]="fieldId()">{{ label() }}</label>
      <div [class]="c().field">
        <select
          [class]="c().control"
          [id]="fieldId()"
          [attr.name]="name()"
          [required]="required()"
          [disabled]="isDisabled()"
          [attr.aria-invalid]="invalid() ? 'true' : null"
          [attr.aria-describedby]="helper() ? fieldId() + '-helper' : null"
          [value]="value()"
          (change)="onSelect($event)"
          (blur)="onTouched()"
        >
          <ng-content />
        </select>
        <span [class]="c().chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="icons.expand" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </span>
      </div>
      @if (helper()) {
        <p [class]="c().helper" [id]="fieldId() + '-helper'">{{ helper() }}</p>
      }
    </div>
  `,
})
export class DsSelectComponent implements ControlValueAccessor {
  protected readonly icons = icons;
  readonly label = input.required<string>();
  readonly name = input.required<string>();
  readonly size = input<SelectContract['size']>();
  readonly helper = input<string>();
  readonly invalid = input(false);
  readonly required = input(false);
  readonly disabled = input(false);
  readonly id = input<string>();
  readonly dsClass = input<string>();

  private readonly uid = `ds-field-${++next}`;
  private readonly formDisabled = signal(false);
  protected readonly value = signal('');
  protected readonly fieldId = computed(() => this.id() ?? `${this.uid}-${this.name()}`);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly c = computed(() =>
    selectClasses({ label: this.label(), name: this.name(), size: this.size(), invalid: this.invalid(), required: this.required(), disabled: this.isDisabled() }),
  );
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));

  private onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};
  protected onSelect(e: Event) {
    const v = (e.target as HTMLSelectElement).value;
    this.value.set(v);
    this.onChange(v);
  }
  writeValue(v: string | null) {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void) {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean) {
    this.formDisabled.set(d);
  }
}
