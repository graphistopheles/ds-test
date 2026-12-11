// Adaptador Angular sobre specs/components/notice.spec.json (specs/requirements/notice.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { notice, cx } from '@ds/core';

@Component({
  selector: 'ds-notice',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()">
      <p [class]="c.title">{{ heading() }}</p>
      <p [class]="c.body"><ng-content /></p>
    </div>
  `,
})
export class DsNoticeComponent {
  /** Se llama heading y no title: el atributo title nativo mostraría un tooltip. */
  readonly heading = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly c = notice();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
