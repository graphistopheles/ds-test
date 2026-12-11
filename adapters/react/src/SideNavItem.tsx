// Adaptador React sobre specs/components/sidenavitem.spec.json (specs/requirements/sidenav.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { sideNavItem, cx, safeHref, type SideNavItemContract } from '@ds/core';

export interface SideNavItemProps extends SideNavItemContract {
  className?: string;
  children: ReactNode;
  /** Componente para enlaces del router (Next Link, React Router Link…). */
  linkAs?: ElementType;
}

export function SideNavItem({ current = false, href, className, children, linkAs }: SideNavItemProps) {
  const Anchor = linkAs ?? 'a';
  return (
    <Anchor className={cx(sideNavItem({ current, href }).root, className)} href={safeHref(href)} aria-current={current ? 'page' : undefined}>
      {children}
    </Anchor>
  );
}
