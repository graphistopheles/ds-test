// Adaptador Angular sobre specs/components/icon.spec.json (specs/requirements/icon.a11y.md). Trazo en unidades del viewBox (ADR-0017).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { icon, iconPath, cx, type IconName } from '@ds/core';

@Component({
  selector: 'ds-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    @if (path(); as d) {
      <span [class]="rootClass()" [attr.role]="label() ? 'img' : null" [attr.aria-label]="label() || null" [attr.aria-hidden]="label() ? null : 'true'">
        <svg [attr.class]="c().glyph" viewBox="0 0 24 24" fill="none" focusable="false" aria-hidden="true">
          <path [attr.d]="d" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    }
  `,
})
export class DsIconComponent {
  readonly name = input.required<IconName>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly label = input<string>();
  readonly dsClass = input<string>();
  protected readonly c = computed(() => icon({ size: this.size() }));
  protected readonly path = computed(() => iconPath(this.name()));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
