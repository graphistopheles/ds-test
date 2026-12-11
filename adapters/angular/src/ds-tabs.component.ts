// Adaptador Angular sobre specs/components/tabs.spec.json (specs/requirements/tabs.a11y.md).
// Uso: <ds-tabs ariaLabel="Secciones de Finanzas" [items]="[{ label: 'Resumen', href: '/finanzas', current: true }]" />
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { tabs, cx } from '@ds/core';
import { DsTabComponent } from './ds-tab.component';

@Component({
  selector: 'ds-tabs',
  standalone: true,
  imports: [DsTabComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <nav [class]="rootClass()" [attr.aria-label]="ariaLabel()">
      <div [class]="c.list">
        @for (item of items(); track item.href) {
          <ds-tab [href]="item.href" [current]="item.current ?? false">{{ item.label }}</ds-tab>
        }
      </div>
    </nav>
  `,
})
export class DsTabsComponent {
  readonly ariaLabel = input.required<string>();
  readonly items = input.required<{ label: string; href: string; current?: boolean }[]>();
  readonly dsClass = input<string>();
  protected readonly c = tabs();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
