'use client';
// Adaptador React sobre specs/components/segmentoption.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import type { ReactNode } from 'react';
import { segmentOption, cx, type SegmentOptionContract } from '@ds/core';

export interface SegmentOptionProps extends SegmentOptionContract {
  className?: string;
  children: ReactNode;
  onSelect?: () => void;
}

export function SegmentOption({ selected = false, className, children, onSelect }: SegmentOptionProps) {
  return (
    <button type="button" className={cx(segmentOption({ selected }).root, className)} aria-pressed={selected} onClick={onSelect}>
      {children}
    </button>
  );
}
