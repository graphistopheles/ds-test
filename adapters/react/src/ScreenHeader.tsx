// Adaptador React sobre specs/components/screenheader.spec.json (specs/requirements/screenheader.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { screenHeader, cx, safeHref, icons, type ScreenHeaderContract } from '@ds/core';

export interface ScreenHeaderProps extends ScreenHeaderContract {
  className?: string;
  title: string;
  action?: ReactNode;
  linkAs?: ElementType;
}

export function ScreenHeader({ backHref, backLabel = 'Volver', title, action, className, linkAs }: ScreenHeaderProps) {
  const c = screenHeader();
  const Anchor = linkAs ?? 'a';
  return (
    <header className={cx(c.root, className)}>
      {backHref && (
        <Anchor className={c.back} href={safeHref(backHref)} aria-label={backLabel}>
          <span className={c.backIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d={icons.back} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </Anchor>
      )}
      <h1 className={c.title}>{title}</h1>
      {action != null && <div className={c.action}>{action}</div>}
    </header>
  );
}
