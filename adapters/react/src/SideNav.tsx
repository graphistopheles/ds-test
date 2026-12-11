// Adaptador React sobre specs/components/sidenav.spec.json (specs/requirements/sidenav.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { sideNav, cx } from '@ds/core';
import { SideNavItem } from './SideNavItem';

export interface SideNavProps {
  className?: string;
  /** Nombre de la navegación (por defecto "Principal"). */
  ariaLabel?: string;
  brand: ReactNode;
  items: { label: string; href: string; current?: boolean }[];
  linkAs?: ElementType;
}

export function SideNav({ ariaLabel = 'Principal', brand, items, className, linkAs }: SideNavProps) {
  const c = sideNav();
  return (
    <nav className={cx(c.root, className)} aria-label={ariaLabel}>
      <div className={c.brand}>{brand}</div>
      <div className={c.list}>
        {items.map((item) => (
          <SideNavItem key={item.href} href={item.href} current={item.current} linkAs={linkAs}>
            {item.label}
          </SideNavItem>
        ))}
      </div>
    </nav>
  );
}
