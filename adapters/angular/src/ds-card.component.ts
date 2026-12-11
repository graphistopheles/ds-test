// Adaptador Angular sobre specs/components/card.spec.json (specs/requirements/card.a11y.md).
// Uso: <ds-card title="Tokens en 3 capas" description="…" [hasEyebrow]="true"><ds-badge eyebrow>Nuevo</ds-badge></ds-card>
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { card, cx, safeHref, type CardContract } from '@ds/core';

@Component({
  selector: 'ds-card',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <ng-template #content>
      @if (hasEyebrow()) {
        <div [class]="c().eyebrow"><ng-content select="[eyebrow]" /></div>
      }
      @switch (headingLevel()) {
        @case ('h2') { <h2 [class]="c().title">{{ title() }}</h2> }
        @case ('h4') { <h4 [class]="c().title">{{ title() }}</h4> }
        @default { <h3 [class]="c().title">{{ title() }}</h3> }
      }
      @if (description()) {
        <p [class]="c().description">{{ description() }}</p>
      }
      @if (!isLink()) {
        <ng-content />
      }
      @if (hasFooter() && !isLink()) {
        <div [class]="c().footer"><ng-content select="[footer]" /></div>
      }
    </ng-template>
    @if (isLink()) {
      <a [class]="rootClass()" [attr.href]="safeHref(href())" [attr.aria-current]="selected() ? 'true' : null"><ng-container [ngTemplateOutlet]="content" /></a>
    } @else {
      <article [class]="rootClass()"><ng-container [ngTemplateOutlet]="content" /></article>
    }
  `,
})
export class DsCardComponent {
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly padding = input<CardContract['padding']>();
  readonly size = input<CardContract['size']>();
  readonly width = input<CardContract['width']>();
  readonly interactive = input(false);
  readonly href = input<string>();
  readonly selected = input(false);
  readonly headingLevel = input<'h2' | 'h3' | 'h4'>('h3');
  /** Angular no sabe si un ng-content llegó vacío: declara las zonas opcionales que usas. */
  readonly hasEyebrow = input(false);
  readonly hasFooter = input(false);
  readonly dsClass = input<string>();
  /** card.a11y: interactiva = un único enlace sin controles dentro (sin footer ni contenido proyectado extra). */
  protected readonly isLink = computed(() => Boolean(this.interactive() && this.href()));
  protected readonly safeHref = safeHref;
  protected readonly c = computed(() => card({ padding: this.padding(), size: this.size(), width: this.width(), interactive: this.isLink(), href: this.href(), selected: this.selected() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
