// Adaptador Angular sobre specs/components/segmentoption.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { segmentOption, cx } from '@ds/core';

@Component({
  selector: 'ds-segment-option',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <button type="button" [class]="rootClass()" [attr.aria-pressed]="selected()" (click)="pressed.emit()"><ng-content /></button>
  `,
})
export class DsSegmentOptionComponent {
  readonly selected = input(false);
  readonly dsClass = input<string>();
  readonly pressed = output<void>();
  protected readonly rootClass = computed(() => cx(segmentOption({ selected: this.selected() }).root, this.dsClass()));
}
