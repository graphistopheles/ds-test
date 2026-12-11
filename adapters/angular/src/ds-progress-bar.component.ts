// Adaptador Angular sobre specs/components/progressbar.spec.json (specs/requirements/progressbar.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { progressBar, cx, dataPercent } from '@ds/core';

@Component({
  selector: 'ds-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()">
      <div [class]="c.track" role="img" [attr.aria-label]="label()"><div [class]="c.fill" [style.width]="width()"></div></div>
      <div [class]="c.labels">
        <span [class]="c.startText">{{ startText() }}</span>
        @if (endText()) {
          <span [class]="c.endText">{{ endText() }}</span>
        }
      </div>
    </div>
  `,
})
export class DsProgressBarComponent {
  readonly value = input.required<string>();
  readonly max = input<string>();
  readonly label = input.required<string>();
  readonly startText = input.required<string>();
  readonly endText = input<string>();
  readonly dsClass = input<string>();
  protected readonly c = progressBar();
  protected readonly width = computed(() => `${dataPercent(this.value(), this.max())}%`);
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
