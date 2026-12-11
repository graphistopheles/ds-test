// Adaptador React sobre specs/components/listrow.spec.json (specs/requirements/listrow.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { listRow, cx, safeHref, icons, type ListRowContract } from '@ds/core';

export interface ListRowProps extends ListRowContract {
  className?: string;
  label: ReactNode;
  value?: ReactNode;
  trailing?: ReactNode;
  linkAs?: ElementType;
}

export function ListRow({ href, label, value, trailing, className, linkAs }: ListRowProps) {
  const c = listRow({ href });
  const Root: ElementType = href ? (linkAs ?? 'a') : 'div';
  return (
    <Root className={cx(c.root, className)} {...(href ? { href: safeHref(href) } : {})}>
      <span className={c.label}>{label}</span>{' '}
      {trailing != null ? <span className={c.trailing}>{trailing}</span> : value != null ? <span className={c.value}>{value}</span> : null}
      {href && (
        <span className={c.arrow} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d={icons.forward} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
    </Root>
  );
}
