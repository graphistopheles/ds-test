// Adaptador Angular sobre specs/components/screenheader.spec.json (specs/requirements/screenheader.a11y.md).
// La entrada se llama heading y no title: el atributo title nativo mostraría un tooltip.
import { ChangeDetectionStrategy, Component, ElementRef, computed, contentChild, input } from '@angular/core';
import { screenHeader, cx, safeHref, icons } from '@ds/core';

@Component({
  selector: 'ds-screen-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <header [class]="rootClass()">
      @if (backHref()) {
        <a [class]="c.back" [attr.href]="safeHref(backHref())" [attr.aria-label]="backLabel()"><span [class]="c.backIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="icons.back" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>
      }
      <h1 [class]="c.title">{{ heading() }}</h1>
      @if (action()) {
        <div [class]="c.action"><ng-content select="[action]" /></div>
      }
    </header>
  `,
})
export class DsScreenHeaderComponent {
  protected readonly icons = icons;
  readonly backHref = input<string>();
  readonly backLabel = input('Volver');
  readonly heading = input.required<string>();
  readonly dsClass = input<string>();
  protected readonly safeHref = safeHref;
  /** Un elemento proyectado con el atributo `action` y la referencia `#action` activa la parte action. */
  protected readonly action = contentChild<ElementRef>('action');
  protected readonly c = screenHeader();
  protected readonly rootClass = computed(() => cx(this.c.root, this.dsClass()));
}
