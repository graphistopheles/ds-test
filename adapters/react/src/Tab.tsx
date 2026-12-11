// Adaptador React sobre specs/components/tab.spec.json (specs/requirements/tabs.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { tab, cx, safeHref, type TabContract } from '@ds/core';

export interface TabProps extends TabContract {
  className?: string;
  children: ReactNode;
  /** Componente para enlaces del router (Next Link, React Router Link…). */
  linkAs?: ElementType;
}

export function Tab({ current = false, href, className, children, linkAs }: TabProps) {
  const Anchor = linkAs ?? 'a';
  return (
    <Anchor className={cx(tab({ current, href }).root, className)} href={safeHref(href)} aria-current={current ? 'page' : undefined}>
      {children}
    </Anchor>
  );
}
