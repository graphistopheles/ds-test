// Adaptador Angular sobre specs/components/step.spec.json (specs/requirements/stepper.a11y.md).
// El selector es el propio <li>: un elemento intermedio rompería la lista (ol > li).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { step, cx, icons, type StepContract } from '@ds/core';

const STATUS = { done: 'Completado', current: 'En curso', todo: 'Pendiente' };

@Component({
  selector: 'li[ds-step]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'rootClass()', '[attr.aria-current]': "state() === 'current' ? 'step' : null" },
  template: `
    <span [class]="c().track" aria-hidden="true"><span [class]="c().lineStart"></span><span [class]="c().marker"><span [class]="c().icon"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="icons.check" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span><span [class]="c().lineEnd"></span></span>
    <span [class]="c().label"><ng-content /></span>
    <span [class]="c().status">{{ statusText() ?? status[state()] }}</span>
  `,
})
export class DsStepComponent {
  protected readonly icons = icons;
  readonly state = input<NonNullable<StepContract['state']>>('todo');
  readonly first = input(false);
  readonly last = input(false);
  readonly statusText = input<string>();
  readonly dsClass = input<string>();
  protected readonly status = STATUS;
  protected readonly c = computed(() => step({ state: this.state(), first: this.first(), last: this.last() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
