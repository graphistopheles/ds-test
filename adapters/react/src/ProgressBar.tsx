// Adaptador React sobre specs/components/progressbar.spec.json (specs/requirements/progressbar.a11y.md).
import type { ReactNode } from 'react';
import { progressBar, cx, dataPercent, type ProgressBarContract } from '@ds/core';

export interface ProgressBarProps extends ProgressBarContract {
  className?: string;
  startText: ReactNode;
  endText?: ReactNode;
}

export function ProgressBar({ value, max, label, startText, endText, className }: ProgressBarProps) {
  const c = progressBar();
  return (
    <div className={cx(c.root, className)}>
      <div className={c.track} role="img" aria-label={label}>
        <div className={c.fill} style={{ width: `${dataPercent(value, max)}%` }} />
      </div>
      <div className={c.labels}>
        <span className={c.startText}>{startText}</span>
        {endText != null && <span className={c.endText}>{endText}</span>}
      </div>
    </div>
  );
}
