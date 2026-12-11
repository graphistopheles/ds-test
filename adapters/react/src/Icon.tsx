// Adaptador React sobre specs/components/icon.spec.json (specs/requirements/icon.a11y.md). Trazo en unidades del viewBox (ADR-0017).
import { icon, iconPath, cx, type IconContract, type IconName } from '@ds/core';

export interface IconProps extends Omit<IconContract, 'name'> {
  name: IconName;
  className?: string;
}

export function Icon({ name, size = 'md', label, className }: IconProps) {
  const c = icon({ size });
  const d = iconPath(name);
  if (!d) return null;
  return (
    <span className={cx(c.root, className)} role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>
      <svg className={c.glyph} viewBox="0 0 24 24" fill="none" focusable="false" aria-hidden="true">
        <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
