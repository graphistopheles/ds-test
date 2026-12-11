'use client';
// Adaptador React sobre specs/components/segmentedcontrol.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { segmentedControl, cx } from '@ds/core';
import { SegmentOption } from './SegmentOption';

export interface SegmentedControlItem {
  label: string;
  value: string;
  selected?: boolean;
}

export interface SegmentedControlProps {
  className?: string;
  /** Nombre del grupo (p. ej. "Periodo"). */
  ariaLabel: string;
  items: SegmentedControlItem[];
  onChange?: (value: string) => void;
}

export function SegmentedControl({ ariaLabel, items, className, onChange }: SegmentedControlProps) {
  return (
    <div className={cx(segmentedControl().root, className)} role="group" aria-label={ariaLabel}>
      {items.map((item) => (
        <SegmentOption key={item.value} selected={item.selected} onSelect={() => onChange?.(item.value)}>
          {item.label}
        </SegmentOption>
      ))}
    </div>
  );
}
