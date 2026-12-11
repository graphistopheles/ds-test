// Adaptador React sobre specs/components/stat.spec.json (specs/requirements/stat.a11y.md).
import type { ReactNode } from 'react';
import { stat, cx, type StatContract } from '@ds/core';

export interface StatProps extends StatContract {
  className?: string;
  label: ReactNode;
  value: ReactNode;
  total?: ReactNode;
  caption?: ReactNode;
}

export function Stat({ size, highlight, trend, label, value, total, caption, className }: StatProps) {
  const c = stat({ size, highlight, trend });
  return (
    <div className={cx(c.root, className)}>
      <p className={c.label}>{label}</p>
      <p className={c.value}>
        {value}
        {total != null && <span className={c.total}>{total}</span>}
      </p>
      {caption != null && <p className={c.caption}>{caption}</p>}
    </div>
  );
}
