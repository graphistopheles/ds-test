// Adaptador Angular sobre specs/components/sidenav.spec.json (specs/requirements/sidenav.a11y.md).
// Uso: <ds-sidenav brand="Mi empresa" [items]="[{ label: 'Finanzas', href: '/finanzas', current: true }]" />
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { sideNav, cx } from '@ds/core';
import { DsSideNavItemComponent } from './ds-side-nav-item.component';

@Component({
  selector: 'ds-sidenav',
  standalone: true,
  imports: [DsSideNavItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <nav [class]="rootClass()" [attr.aria-label]="ariaLabel()">
      <div [class]="c.brand">{{ brand() }}<ng-content select="[brand]" /></div>
      <div [class]="c.list">
        @for (item of items(); track item.href) {
          <ds-sidenav-item [href]="item.href" [current]="item.current ?? false">{{ item.label }}</ds-sidenav-item>
        }
      </div>
    </nav>
  `,
})
export class DsSideNavComponent {
  readonly ariaLabel = input('Principal');
  readonly brand = input<string>();
  readonly items = input.required<{ label: string; href: string; current?: boolean }[]>();
  readonly dsClass = input<string>();
  protected readonly c = sideNav();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
