// Adaptador React sobre specs/components/badge.spec.json (specs/requirements/badge.a11y.md).
import type { ReactNode } from 'react';
import { badge, cx, type BadgeContract } from '@ds/core';

export interface BadgeProps extends BadgeContract {
  className?: string;
  children: ReactNode;
}

export function Badge({ tone, category, emphasis, dot = false, className, children }: BadgeProps) {
  const c = badge({ tone, category, emphasis, dot });
  return (
    <span className={cx(c.root, className)}>
      {dot && (
        <span className={c.indicator} aria-hidden="true">
          <svg viewBox="0 0 16 16" width="100%" height="100%" focusable="false">
            <circle cx="8" cy="8" r="3" fill="currentColor" />
          </svg>
        </span>
      )}
      {children}
    </span>
  );
}
