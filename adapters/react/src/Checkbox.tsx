'use client';
// Adaptador React sobre specs/components/checkbox.spec.json (specs/requirements/checkbox.a11y.md).
import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { checkbox, cx, icons, type CheckboxContract } from '@ds/core';

export interface CheckboxProps extends CheckboxContract, Omit<ComponentPropsWithoutRef<'input'>, keyof CheckboxContract | 'className' | 'type' | 'children'> {
  className?: string;
  children: ReactNode;
}

export function Checkbox({ checked, indeterminate = false, hideLabel = false, disabled = false, className, children, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  // checkbox.a11y: indeterminate es una propiedad del input, no un atributo
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  const c = checkbox({ indeterminate, hideLabel, disabled });
  return (
    <label className={cx(c.root, className)}>
      <span className={c.box}>
        <input {...rest} ref={ref} className={c.control} type="checkbox" checked={checked} disabled={disabled} />
        <span className={c.mark} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false">
            <path d={indeterminate ? icons.partial : icons.check} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className={c.text}>{children}</span>
    </label>
  );
}
