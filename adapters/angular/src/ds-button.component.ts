// Adaptador Angular sobre specs/components/button.spec.json. Estilos: @ds/core (clases) + @ds/css.
// Aquí solo estructura, semántica y a11y (specs/requirements/button.a11y.md). dsClass = capa "extensions".
// Uso: <ds-button variant="primary" (pressed)="save()">Guardar</ds-button>
//      <ds-button href="/docs">Ver docs <svg icon #icon …></svg></ds-button>
import { ChangeDetectionStrategy, Component, ElementRef, computed, contentChild, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { button, cx, safeHref, type ButtonContract } from '@ds/core';

@Component({
  selector: 'ds-button',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <ng-template #content>
      <span [class]="c().label"><ng-content /></span>
      @if (icon()) {
        <span [class]="c().icon" aria-hidden="true"><ng-content select="[icon]" /></span>
      }
    </ng-template>
    @if (href()) {
      <!-- Un enlace nunca se deshabilita (button.a11y.md) -->
      <a [class]="rootClass()" [attr.href]="safeHref(href())" [attr.aria-label]="ariaLabel() ?? null"><ng-container [ngTemplateOutlet]="content" /></a>
    } @else {
      <button [class]="rootClass()" [attr.type]="type()" [disabled]="disabled()" [attr.aria-label]="ariaLabel() ?? null" (click)="pressed.emit($event)">
        <ng-container [ngTemplateOutlet]="content" />
      </button>
    }
  `,
})
export class DsButtonComponent {
  readonly variant = input<ButtonContract['variant']>();
  readonly size = input<ButtonContract['size']>();
  readonly brand = input(false);
  readonly disabled = input(false);
  readonly href = input<string>();
  readonly type = input<NonNullable<ButtonContract['type']>>('button');
  readonly ariaLabel = input<string>();
  readonly dsClass = input<string>();
  readonly pressed = output<MouseEvent>();
  /** Un elemento proyectado con el atributo `icon` y la referencia `#icon` activa la parte icon. */
  protected readonly safeHref = safeHref;
  protected readonly icon = contentChild<ElementRef>('icon');
  protected readonly c = computed(() => button({ variant: this.variant(), size: this.size(), brand: this.brand(), disabled: this.disabled(), href: this.href(), type: this.type() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
