// Adaptador React sobre specs/components/step.spec.json (specs/requirements/stepper.a11y.md).
import type { ReactNode } from 'react';
import { step, cx, icons, type StepContract } from '@ds/core';

const STATUS = { done: 'Completado', current: 'En curso', todo: 'Pendiente' };

export interface StepProps extends StepContract {
  className?: string;
  children: ReactNode;
}

export function Step({ state = 'todo', first = false, last = false, statusText, children, className }: StepProps) {
  const c = step({ state, first, last });
  return (
    <li className={cx(c.root, className)} aria-current={state === 'current' ? 'step' : undefined}>
      <span className={c.track} aria-hidden="true">
        <span className={c.lineStart} />
        <span className={c.marker}>
          <span className={c.icon}>
            <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d={icons.check} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </span>
        <span className={c.lineEnd} />
      </span>
      <span className={c.label}>{children}</span>
      <span className={c.status}>{statusText ?? STATUS[state]}</span>
    </li>
  );
}
