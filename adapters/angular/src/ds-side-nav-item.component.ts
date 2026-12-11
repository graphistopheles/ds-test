// Adaptador Angular sobre specs/components/sidenavitem.spec.json (specs/requirements/sidenav.a11y.md).
// Uso: <ds-sidenav-item href="/finanzas" [current]="true">Finanzas</ds-sidenav-item>
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { sideNavItem, cx, safeHref } from '@ds/core';

@Component({
  selector: 'ds-sidenav-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<a [class]="rootClass()" [attr.href]="safeHref(href())" [attr.aria-current]="current() ? 'page' : null"><ng-content /></a>`,
})
export class DsSideNavItemComponent {
  readonly current = input(false);
  readonly href = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly rootClass = computed(() => cx(sideNavItem({ current: this.current(), href: this.href() }).root, this.dsClass()));
}
