// Adaptador React sobre specs/components/breadcrumb.spec.json (specs/requirements/breadcrumb.a11y.md).
import type { ElementType } from 'react';
import { breadcrumb, cx, safeHref } from '@ds/core';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  className?: string;
  /** Del nivel más general al actual. El último es la vista actual (sin enlace). */
  items: BreadcrumbItem[];
  /** Componente para enlaces del router (Next Link, React Router Link…). */
  linkAs?: ElementType;
  /** Solo si la página tiene más de un breadcrumb (nombre único por nav). */
  ariaLabel?: string;
}

export function Breadcrumb({ items, className, linkAs, ariaLabel = 'Ruta' }: BreadcrumbProps) {
  const c = breadcrumb();
  const Anchor = linkAs ?? 'a';
  return (
    <nav className={cx(c.root, className)} aria-label={ariaLabel}>
      <ol className={c.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${i}-${item.label}`} className={c.item}>
              {last ? (
                <span className={c.current} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <Anchor className={c.link} href={safeHref(item.href)}>
                    {item.label}
                  </Anchor>
                  <span className={c.separator} aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
