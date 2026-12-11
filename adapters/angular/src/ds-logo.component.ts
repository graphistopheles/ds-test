// Adaptador Angular sobre specs/components/logo.spec.json (specs/requirements/logo.a11y.md). Dibujo: ADR-0018.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { logo, logoSrc, cx } from '@ds/core';

@Component({
  selector: 'ds-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<span [class]="rootClass()"><img [class]="c().image" [src]="src" [alt]="label()" /></span>`,
})
export class DsLogoComponent {
  readonly size = input<'sm' | 'md'>('md');
  readonly label = input('Marca');
  readonly dsClass = input<string>();
  protected readonly src = logoSrc;
  protected readonly c = computed(() => logo({ size: this.size() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
