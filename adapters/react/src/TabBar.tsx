// Adaptador React sobre specs/components/tabbar.spec.json (specs/requirements/tabbar.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { tabBar, cx } from '@ds/core';
import { TabBarItem } from './TabBarItem';

export interface TabBarProps {
  className?: string;
  /** Nombre de la navegación (por defecto "Principal"). */
  ariaLabel?: string;
  items: { label: string; href: string; icon?: ReactNode; current?: boolean }[];
  linkAs?: ElementType;
}

export function TabBar({ ariaLabel = 'Principal', items, className, linkAs }: TabBarProps) {
  return (
    <nav className={cx(tabBar().root, className)} aria-label={ariaLabel}>
      {items.map((item) => (
        <TabBarItem key={item.href} href={item.href} current={item.current} icon={item.icon} linkAs={linkAs}>
          {item.label}
        </TabBarItem>
      ))}
    </nav>
  );
}
