// Adaptador React sobre specs/components/note.spec.json (specs/requirements/note.a11y.md).
import type { ReactNode } from 'react';
import { note, cx } from '@ds/core';

export interface NoteProps {
  className?: string;
  /** La nota cambia mientras el usuario está en la vista: se anuncia (role="status"). */
  live?: boolean;
  children: ReactNode;
}

export function Note({ live = false, className, children }: NoteProps) {
  const c = note();
  return (
    <p className={cx(c.root, className)} role={live ? 'status' : undefined}>
      {children}
    </p>
  );
}
