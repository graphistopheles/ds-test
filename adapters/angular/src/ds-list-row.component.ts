// Adaptador Angular sobre specs/components/listrow.spec.json (specs/requirements/listrow.a11y.md).
// Un elemento proyectado con el atributo `trailing` y la referencia `#trailing` activa la parte trailing.
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, contentChild, input } from '@angular/core';
import { listRow, cx, safeHref, icons } from '@ds/core';

@Component({
  selector: 'ds-list-row',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    @if (href()) {
      <a [class]="rootClass()" [attr.href]="safeHref(href())"><ng-container [ngTemplateOutlet]="content" /></a>
    } @else {
      <div [class]="rootClass()"><ng-container [ngTemplateOutlet]="content" /></div>
    }
    <ng-template #content>
      <span [class]="c.label">{{ label() }}</span>&ngsp;
      @if (trailing()) {
        <span [class]="c.trailing"><ng-content select="[trailing]" /></span>
      } @else if (value()) {
        <span [class]="c.value">{{ value() }}</span>
      }
      @if (href()) {
        <span [class]="c.arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="icons.forward" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      }
    </ng-template>
  `,
})
export class DsListRowComponent {
  protected readonly icons = icons;
  readonly href = input<string>();
  readonly label = input.required<string>();
  readonly value = input<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  protected readonly trailing = contentChild<ElementRef>('trailing');
  protected readonly c = listRow();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
