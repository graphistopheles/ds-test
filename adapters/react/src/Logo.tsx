// Adaptador React sobre specs/components/logo.spec.json (specs/requirements/logo.a11y.md). Dibujo: ADR-0018.
import { logo, logoSrc, cx, type LogoContract } from '@ds/core';

export interface LogoProps extends LogoContract {
  className?: string;
}

export function Logo({ size, label = 'Marca', className }: LogoProps) {
  const c = logo({ size });
  return (
    <span className={cx(c.root, className)}>
      <img className={c.image} src={logoSrc} alt={label} />
    </span>
  );
}
