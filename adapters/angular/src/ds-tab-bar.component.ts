// Adaptador Angular sobre specs/components/tabbar.spec.json (specs/requirements/tabbar.a11y.md).
// Con iconos: proyecta <ds-tab-bar-item> como hijos en vez de usar items.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { tabBar, cx } from '@ds/core';
import { DsTabBarItemComponent } from './ds-tab-bar-item.component';

@Component({
  selector: 'ds-tab-bar',
  standalone: true,
  imports: [DsTabBarItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <nav [class]="rootClass()" [attr.aria-label]="ariaLabel()">
      @for (item of items(); track item.href) {
        <ds-tab-bar-item [href]="item.href" [current]="item.current ?? false">{{ item.label }}</ds-tab-bar-item>
      }
      <ng-content />
    </nav>
  `,
})
export class DsTabBarComponent {
  readonly ariaLabel = input('Principal');
  readonly items = input<{ label: string; href: string; current?: boolean }[]>([]);
  readonly dsClass = input<string>();
  protected readonly rootClass = computed(() => cx(tabBar().root, this.dsClass()));
}
