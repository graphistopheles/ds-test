// Adaptador Angular sobre specs/components/textarea.spec.json (specs/requirements/textarea.a11y.md).
// Compatible con formularios reactivos y template-driven (ControlValueAccessor).
//   <ds-textarea label="Comentarios" name="comentarios" [formControl]="comentarios" />
import { ChangeDetectionStrategy, Component, computed, forwardRef, input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { textarea as textareaClasses, cx } from '@ds/core';

let next = 0;

@Component({
  selector: 'ds-textarea',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DsTextareaComponent), multi: true }],
  template: `
    <div [class]="rootClass()">
      <label [class]="c().label" [attr.for]="fieldId()">{{ label() }}</label>
      <div [class]="c().field">
        <textarea
          [class]="c().control"
          [id]="fieldId()"
          [attr.name]="name()"
          [attr.rows]="rows()"
          [attr.placeholder]="placeholder() ?? null"
          [attr.maxlength]="maxlength() ?? null"
          [required]="required()"
          [disabled]="isDisabled()"
          [attr.aria-invalid]="invalid() ? 'true' : null"
          [attr.aria-describedby]="describedBy()"
          [value]="value()"
          (input)="onInput($event)"
          (blur)="onTouched()"
        ></textarea>
      </div>
      @if (helper() || counter()) {
        <div [class]="c().footer">
          @if (helper()) {
            <p [class]="c().helper" [id]="fieldId() + '-helper'">{{ helper() }}</p>
          } @else {
            <span></span>
          }
          @if (counter()) {
            <p [class]="c().counter" [id]="fieldId() + '-counter'">{{ counter() }}</p>
          }
        </div>
      }
    </div>
  `,
})
export class DsTextareaComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly name = input.required<string>();
  readonly placeholder = input<string>();
  readonly maxlength = input<string>();
  readonly counter = input<string>();
  readonly rows = input(4);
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
  protected readonly describedBy = computed(() => [this.helper() ? this.fieldId() + '-helper' : '', this.counter() ? this.fieldId() + '-counter' : ''].filter(Boolean).join(' ') || null);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly c = computed(() =>
    textareaClasses({ label: this.label(), name: this.name(), invalid: this.invalid(), required: this.required(), disabled: this.isDisabled() }),
  );
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));

  private onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};
  protected onInput(e: Event) {
    const v = (e.target as HTMLTextAreaElement).value;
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
