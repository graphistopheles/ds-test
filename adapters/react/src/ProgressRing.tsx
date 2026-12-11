// Adaptador React sobre specs/components/progressring.spec.json (specs/requirements/progressring.a11y.md).
// Medidas del círculo en unidades del viewBox (ADR-0016): el tamaño real lo da el contrato.
import type { ReactNode } from 'react';
import { progressRing, cx, dataPercent, type ProgressRingContract } from '@ds/core';

export interface ProgressRingProps extends ProgressRingContract {
  className?: string;
  valueText: ReactNode;
}

const CIRCLE = { cx: 40, cy: 40, r: 34, fill: 'none', stroke: 'currentColor', strokeWidth: 6 } as const;

export function ProgressRing({ value, max, label, valueText, className }: ProgressRingProps) {
  const c = progressRing();
  const p = dataPercent(value, max);
  return (
    <div className={cx(c.root, className)}>
      <svg className={c.drawing} viewBox="0 0 80 80" role="img" aria-label={label}>
        <circle className={c.track} {...CIRCLE} />
        {p > 0 && <circle className={c.fill} {...CIRCLE} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 - p} transform="rotate(-90 40 40)" />}
      </svg>
      <span className={c.valueText}>{valueText}</span>
    </div>
  );
}
