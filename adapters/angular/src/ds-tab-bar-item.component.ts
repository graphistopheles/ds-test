// Adaptador Angular sobre specs/components/tabbaritem.spec.json (specs/requirements/tabbar.a11y.md).
// Un elemento proyectado con el atributo `icon` y la referencia `#icon` activa la parte icon.
import { ChangeDetectionStrategy, Component, ElementRef, computed, contentChild, input } from '@angular/core';
import { tabBarItem, cx, safeHref } from '@ds/core';

@Component({
  selector: 'ds-tab-bar-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <a [class]="rootClass()" [attr.href]="safeHref(href())" [attr.aria-current]="current() ? 'page' : null">
      @if (icon()) {
        <span [class]="c().icon" aria-hidden="true"><ng-content select="[icon]" /></span>
      }
      <span [class]="c().label"><ng-content /></span>
    </a>
  `,
})
export class DsTabBarItemComponent {
  readonly current = input(false);
  readonly href = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly icon = contentChild<ElementRef>('icon');
  protected readonly c = computed(() => tabBarItem({ current: this.current(), href: this.href() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
