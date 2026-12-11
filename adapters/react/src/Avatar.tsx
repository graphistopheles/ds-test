// Adaptador React sobre specs/components/avatar.spec.json (specs/requirements/avatar.a11y.md).
import { avatar, cx, type AvatarContract } from '@ds/core';

export interface AvatarProps extends AvatarContract {
  className?: string;
  initials: string;
  /** El nombre ya está escrito al lado. */
  decorative?: boolean;
}

export function Avatar({ size, name, initials, decorative = false, className }: AvatarProps) {
  const c = avatar({ size, name });
  const a11y = decorative ? ({ 'aria-hidden': true } as const) : { role: 'img', 'aria-label': name };
  return (
    <span className={cx(c.root, className)} {...a11y}>
      <span className={c.initials} aria-hidden="true">
        {initials}
      </span>
    </span>
  );
}
