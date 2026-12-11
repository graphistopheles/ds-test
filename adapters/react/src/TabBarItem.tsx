// Adaptador React sobre specs/components/tabbaritem.spec.json (specs/requirements/tabbar.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { tabBarItem, cx, safeHref, type TabBarItemContract } from '@ds/core';

export interface TabBarItemProps extends TabBarItemContract {
  className?: string;
  children: ReactNode;
  /** Icono decorativo; usa currentColor. */
  icon?: ReactNode;
  /** Componente para enlaces del router (Next Link, React Router Link…). */
  linkAs?: ElementType;
}

export function TabBarItem({ current = false, href, className, children, icon, linkAs }: TabBarItemProps) {
  const Anchor = linkAs ?? 'a';
  const c = tabBarItem({ current, href });
  return (
    <Anchor className={cx(c.root, className)} href={safeHref(href)} aria-current={current ? 'page' : undefined}>
      {icon != null && (
        <span className={c.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={c.label}>{children}</span>
    </Anchor>
  );
}
