// Adaptador Angular sobre specs/components/breadcrumb.spec.json (specs/requirements/breadcrumb.a11y.md).
// Uso: <ds-breadcrumb [items]="[{ label: 'Finanzas', href: '/finanzas' }, { label: 'Resumen' }]" />
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { breadcrumb, cx, safeHref } from '@ds/core';

@Component({
  selector: 'ds-breadcrumb',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <nav [class]="rootClass()" [attr.aria-label]="ariaLabel()">
      <ol [class]="c.list">
        @for (item of items(); track $index; let last = $last) {
          <li [class]="c.item">
            @if (last) {
              <span [class]="c.current" aria-current="page">{{ item.label }}</span>
            } @else {
              <a [class]="c.link" [attr.href]="safeHref(item.href)">{{ item.label }}</a>
              <span [class]="c.separator" aria-hidden="true">/</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class DsBreadcrumbComponent {
  readonly items = input.required<{ label: string; href?: string }[]>();
  readonly ariaLabel = input('Ruta');
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly c = breadcrumb();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
