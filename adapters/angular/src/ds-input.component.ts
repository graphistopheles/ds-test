// Adaptador Angular sobre specs/components/input.spec.json (specs/requirements/input.a11y.md).
// Compatible con formularios reactivos y template-driven (ControlValueAccessor):
//   <ds-input label="Correo de trabajo" name="email" type="email" [formControl]="email" />
//   <ds-input label="Buscar" name="q" type="search" size="sm"><svg icon #icon …></svg></ds-input>
import { ChangeDetectionStrategy, Component, ElementRef, computed, contentChild, forwardRef, input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { input as inputClasses, cx, type InputContract } from '@ds/core';

let next = 0;
const AUTOCOMPLETE_BY_TYPE: Record<string, string> = { email: 'email', url: 'url', password: 'current-password' };

@Component({
  selector: 'ds-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DsInputComponent), multi: true }],
  template: `
    <div [class]="rootClass()">
      <label [class]="c().label" [attr.for]="fieldId()">{{ label() }}</label>
      <div [class]="c().field">
      @if (icon()) {
        <span [class]="c().icon" aria-hidden="true"><ng-content select="[icon]" /></span>
      }
      <input
        [class]="c().control"
        [id]="fieldId()"
        [attr.name]="name()"
        [attr.type]="type()"
        [attr.placeholder]="placeholder() ?? null"
        [required]="required()"
        [disabled]="isDisabled()"
        [attr.autocomplete]="autocomplete() ?? autocompleteByType()"
        [attr.inputmode]="type() === 'number' ? 'decimal' : null"
        [attr.aria-invalid]="invalid() ? 'true' : null"
        [attr.aria-describedby]="helper() ? fieldId() + '-helper' : null"
        [value]="value()"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      </div>
      @if (helper()) {
        <p [class]="c().helper" [id]="fieldId() + '-helper'">{{ helper() }}</p>
      }
    </div>
  `,
})
export class DsInputComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly name = input.required<string>();
  readonly type = input<NonNullable<InputContract['type']>>('text');
  readonly size = input<InputContract['size']>();
  readonly placeholder = input<string>();
  readonly helper = input<string>();
  readonly invalid = input(false);
  readonly required = input(false);
  readonly disabled = input(false);
  readonly autocomplete = input<string>();
  readonly id = input<string>();
  readonly dsClass = input<string>();

  /** Un elemento proyectado con el atributo `icon` y la referencia `#icon` activa la parte icon. */
  protected readonly icon = contentChild<ElementRef>('icon');
  private readonly uid = `ds-field-${++next}`;
  private readonly formDisabled = signal(false);
  protected readonly value = signal('');
  protected readonly fieldId = computed(() => this.id() ?? `${this.uid}-${this.name()}`);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly autocompleteByType = computed(() => AUTOCOMPLETE_BY_TYPE[this.type()] ?? null);
  protected readonly c = computed(() =>
    inputClasses({ label: this.label(), name: this.name(), type: this.type(), size: this.size(), invalid: this.invalid(), required: this.required(), disabled: this.isDisabled() }),
  );
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));

  private onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};
  protected onInput(e: Event) {
    const v = (e.target as HTMLInputElement).value;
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
