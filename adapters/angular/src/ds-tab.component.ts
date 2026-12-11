// Adaptador Angular sobre specs/components/tab.spec.json (specs/requirements/tabs.a11y.md).
// Uso: <ds-tab href="/finanzas/bonos" [current]="true">Bonos</ds-tab>
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { tab, cx, safeHref } from '@ds/core';

@Component({
  selector: 'ds-tab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<a [class]="rootClass()" [attr.href]="safeHref(href())" [attr.aria-current]="current() ? 'page' : null"><ng-content /></a>`,
})
export class DsTabComponent {
  readonly current = input(false);
  readonly href = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly rootClass = computed(() => cx(tab({ current: this.current(), href: this.href() }).root, this.dsClass()));
}
