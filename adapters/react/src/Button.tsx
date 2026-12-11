// Adaptador React sobre specs/components/button.spec.json. Estilos: @ds/core (clases) + @ds/css.
// Aquí solo estructura, semántica y a11y (specs/requirements/button.a11y.md). className = capa "extensions".
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { button, cx, safeHref, type ButtonContract } from '@ds/core';

export interface ButtonProps extends ButtonContract, Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonContract | 'className' | 'children'> {
  className?: string;
  children: ReactNode;
  /** Icono opcional a la derecha. Es decorativo: se marca aria-hidden. */
  icon?: ReactNode;
  /** Componente para enlaces del router (Next Link, React Router Link…). Solo aplica con `href`. */
  linkAs?: ElementType;
}

export function Button({ variant, size, brand = false, disabled = false, href, type = 'button', className, children, icon, linkAs, ...rest }: ButtonProps) {
  const c = button({ variant, size, brand, disabled, href, type });
  const content = (
    <>
      <span className={c.label}>{children}</span>
      {icon != null && (
        <span className={c.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );
  // Un enlace nunca se deshabilita (button.a11y.md): no recibe disabled; sí onClick, target, rel y aria-*.
  if (href) {
    const Anchor = linkAs ?? 'a';
    return (
      <Anchor {...(rest as Record<string, unknown>)} className={cx(c.root, className)} href={safeHref(href)}>
        {content}
      </Anchor>
    );
  }
  return (
    <button {...rest} className={cx(c.root, className)} type={type} disabled={disabled}>
      {content}
    </button>
  );
}
