// Adaptador React sobre specs/components/stepper.spec.json (specs/requirements/stepper.a11y.md).
import { stepper, cx, type StepperContract } from '@ds/core';
import { Step } from './Step';

export interface StepperProps extends StepperContract {
  className?: string;
  /** Nombre de la lista ("Estado de la solicitud"). */
  ariaLabel: string;
  items: string[];
}

export function Stepper({ current, ariaLabel, items, className }: StepperProps) {
  const n = Number(current) || 1;
  return (
    <ol className={cx(stepper({ current }).root, className)} role="list" aria-label={ariaLabel}>
      {items.map((label, i) => (
        <Step key={label} state={i + 1 < n ? 'done' : i + 1 === n ? 'current' : 'todo'} first={i === 0} last={i === items.length - 1}>
          {label}
        </Step>
      ))}
    </ol>
  );
}
