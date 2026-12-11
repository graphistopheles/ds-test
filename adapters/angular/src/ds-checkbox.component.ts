// Adaptador Angular sobre specs/components/checkbox.spec.json (specs/requirements/checkbox.a11y.md).
// Compatible con formularios (ControlValueAccessor): <ds-checkbox [formControl]="paga">Paga la primera cuota al día</ds-checkbox>
import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, forwardRef, input, signal, viewChild } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { checkbox, cx, icons } from '@ds/core';

@Component({
  selector: 'ds-checkbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DsCheckboxComponent), multi: true }],
  template: `
    <label [class]="rootClass()">
      <span [class]="c().box">
        <input #control [class]="c().control" type="checkbox" [checked]="value()" [disabled]="isDisabled()" [attr.name]="name() ?? null" (change)="onToggle($event)" (blur)="onTouched()" />
        <span [class]="c().mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="indeterminate() ? icons.partial : icons.check" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
      </span>
      <span [class]="c().text"><ng-content /></span>
    </label>
  `,
})
export class DsCheckboxComponent implements ControlValueAccessor {
  protected readonly icons = icons;
  readonly indeterminate = input(false);
  readonly hideLabel = input(false);
  readonly disabled = input(false);
  readonly name = input<string>();
  readonly dsClass = input<string>();
  private readonly control = viewChild<ElementRef<HTMLInputElement>>('control');
  private readonly formDisabled = signal(false);
  protected readonly value = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly c = computed(() => checkbox({ indeterminate: this.indeterminate(), hideLabel: this.hideLabel(), disabled: this.isDisabled() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
  constructor() {
    // checkbox.a11y: indeterminate es una propiedad del input
    effect(() => {
      const el = this.control()?.nativeElement;
      if (el) el.indeterminate = this.indeterminate();
    });
  }
  private onChange: (v: boolean) => void = () => {};
  protected onTouched: () => void = () => {};
  protected onToggle(e: Event) {
    const v = (e.target as HTMLInputElement).checked;
    this.value.set(v);
    this.onChange(v);
  }
  writeValue(v: boolean | null) {
    this.value.set(Boolean(v));
  }
  registerOnChange(fn: (v: boolean) => void) {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean) {
    this.formDisabled.set(d);
  }
}
