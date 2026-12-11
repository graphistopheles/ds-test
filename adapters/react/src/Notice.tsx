// Adaptador React sobre specs/components/notice.spec.json (specs/requirements/notice.a11y.md).
import type { ReactNode } from 'react';
import { notice, cx } from '@ds/core';

export interface NoticeProps {
  className?: string;
  title: ReactNode;
  children: ReactNode;
}

export function Notice({ title, children, className }: NoticeProps) {
  const c = notice();
  return (
    <div className={cx(c.root, className)}>
      <p className={c.title}>{title}</p>
      <p className={c.body}>{children}</p>
    </div>
  );
}
