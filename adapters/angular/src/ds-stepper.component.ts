// Adaptador Angular sobre specs/components/stepper.spec.json (specs/requirements/stepper.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { stepper, cx, type StepContract } from '@ds/core';
import { DsStepComponent } from './ds-step.component';

@Component({
  selector: 'ds-stepper',
  standalone: true,
  imports: [DsStepComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <ol [class]="rootClass()" role="list" [attr.aria-label]="ariaLabel()">
      @for (label of items(); track label; let i = $index; let first = $first; let last = $last) {
        <li ds-step [state]="stateOf(i)" [first]="first" [last]="last">{{ label }}</li>
      }
    </ol>
  `,
})
export class DsStepperComponent {
  readonly current = input.required<string>();
  readonly ariaLabel = input.required<string>();
  readonly items = input.required<string[]>();
  readonly dsClass = input<string>();
  protected readonly rootClass = computed(() => cx(stepper({ current: this.current() }).root, this.dsClass()));
  protected stateOf(i: number): NonNullable<StepContract['state']> {
    const n = Number(this.current()) || 1;
    return i + 1 < n ? 'done' : i + 1 === n ? 'current' : 'todo';
  }
}
