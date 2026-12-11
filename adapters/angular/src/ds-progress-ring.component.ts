// Adaptador Angular sobre specs/components/progressring.spec.json (specs/requirements/progressring.a11y.md).
// Medidas del círculo en unidades del viewBox (ADR-0016): el tamaño real lo da el contrato.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { progressRing, cx, dataPercent } from '@ds/core';

@Component({
  selector: 'ds-progress-ring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()">
      <svg [attr.class]="c.drawing" viewBox="0 0 80 80" role="img" [attr.aria-label]="label()">
        <circle [attr.class]="c.track" cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="6" />
        @if (percent() > 0) {
          <circle [attr.class]="c.fill" cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100" [attr.stroke-dashoffset]="100 - percent()" transform="rotate(-90 40 40)" />
        }
      </svg>
      <span [class]="c.valueText">{{ valueText() }}</span>
    </div>
  `,
})
export class DsProgressRingComponent {
  readonly value = input.required<string>();
  readonly max = input<string>();
  readonly label = input.required<string>();
  readonly valueText = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly c = progressRing();
  protected readonly percent = computed(() => dataPercent(this.value(), this.max()));
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
