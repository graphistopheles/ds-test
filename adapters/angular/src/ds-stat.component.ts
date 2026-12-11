// Adaptador Angular sobre specs/components/stat.spec.json (specs/requirements/stat.a11y.md).
// Uso: <ds-stat label="Aprobadas" value="12" total="/ 18" />
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { stat, cx, type StatContract } from '@ds/core';

@Component({
  selector: 'ds-stat',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()">
      <p [class]="c().label">{{ label() }}</p>
      <p [class]="c().value">{{ value() }}@if (total()) {<span [class]="c().total">{{ total() }}</span>}</p>
      @if (caption()) {
        <p [class]="c().caption">{{ caption() }}</p>
      }
    </div>
  `,
})
export class DsStatComponent {
  readonly size = input<StatContract['size']>();
  readonly highlight = input<StatContract['highlight']>();
  readonly trend = input<StatContract['trend']>();
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly total = input<string>();
  readonly caption = input<string>();
  readonly dsClass = input<string>();
  protected readonly c = computed(() => stat({ size: this.size(), highlight: this.highlight(), trend: this.trend() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
