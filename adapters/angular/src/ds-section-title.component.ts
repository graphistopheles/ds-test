// Adaptador Angular sobre specs/components/sectiontitle.spec.json (specs/requirements/sectiontitle.a11y.md).
// La entrada se llama heading y no title: el atributo title nativo mostraría un tooltip.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { sectionTitle, cx, safeHref } from '@ds/core';

@Component({
  selector: 'ds-section-title',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div [class]="rootClass()">
      @if (level() === 'h3') {
        <h3 [class]="c().title">{{ heading() }}</h3>
      } @else {
        <h2 [class]="c().title">{{ heading() }}</h2>
      }
      @if (actionLabel() && actionHref()) {
        <a [class]="c().action" [attr.href]="safeHref(actionHref())" [attr.aria-label]="actionLabel() + ': ' + heading()">{{ actionLabel() }}</a>
      }
    </div>
  `,
})
export class DsSectionTitleComponent {
  readonly level = input<'h2' | 'h3'>('h2');
  readonly heading = input.required<string>();
  readonly actionLabel = input<string>();
  readonly actionHref = input<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly c = computed(() => sectionTitle({ level: this.level() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
