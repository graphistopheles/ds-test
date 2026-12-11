// Adaptador Angular sobre specs/components/avatar.spec.json (specs/requirements/avatar.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { avatar, cx, type AvatarContract } from '@ds/core';

@Component({
  selector: 'ds-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <span [class]="rootClass()" [attr.role]="decorative() ? null : 'img'" [attr.aria-label]="decorative() ? null : name()" [attr.aria-hidden]="decorative() ? 'true' : null">
      <span [class]="c().initials" aria-hidden="true">{{ initials() }}</span>
    </span>
  `,
})
export class DsAvatarComponent {
  readonly size = input<AvatarContract['size']>();
  readonly name = input.required<string>();
  readonly initials = input.required<string>();
  /** El nombre ya está escrito al lado. */
  readonly decorative = input(false);
  readonly dsClass = input<string>();
  protected readonly c = computed(() => avatar({ size: this.size(), name: this.name() }));
  protected readonly rootClass = computed(() => cx(this.c().root, this.dsClass()));
}
