// Adaptador Angular sobre specs/components/segmentedcontrol.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { segmentedControl, cx } from '@ds/core';
import { DsSegmentOptionComponent } from './ds-segment-option.component';

@Component({
  selector: 'ds-segmented-control',
  standalone: true,
  imports: [DsSegmentOptionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()" role="group" [attr.aria-label]="ariaLabel()">
      @for (item of items(); track item.value) {
        <ds-segment-option [selected]="item.selected ?? false" (pressed)="changed.emit(item.value)">{{ item.label }}</ds-segment-option>
      }
    </div>
  `,
})
export class DsSegmentedControlComponent {
  readonly ariaLabel = input.required<string>();
  readonly items = input.required<{ label: string; value: string; selected?: boolean }[]>();
  readonly dsClass = input<string>();
  readonly changed = output<string>();
  protected readonly rootClass = computed(() => cx(segmentedControl().root, this.dsClass()));
}
