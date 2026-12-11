// Adaptador React sobre specs/components/tabs.spec.json (specs/requirements/tabs.a11y.md).
import type { ElementType } from 'react';
import { tabs, cx } from '@ds/core';
import { Tab } from './Tab';

export interface TabsItem {
  label: string;
  href: string;
  current?: boolean;
}

export interface TabsProps {
  className?: string;
  /** Nombre de la navegación (p. ej. "Secciones de Finanzas"). */
  ariaLabel: string;
  items: TabsItem[];
  linkAs?: ElementType;
}

export function Tabs({ ariaLabel, items, className, linkAs }: TabsProps) {
  const c = tabs();
  return (
    <nav className={cx(c.root, className)} aria-label={ariaLabel}>
      <div className={c.list}>
        {items.map((item) => (
          <Tab key={item.href} href={item.href} current={item.current} linkAs={linkAs}>
            {item.label}
          </Tab>
        ))}
      </div>
    </nav>
  );
}
