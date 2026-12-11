'use client';
// Adaptador React sobre specs/components/select.spec.json (specs/requirements/select.a11y.md).
// <select> nativo: las opciones van como children (<option>). 'use client' por los handlers (onChange) de la app.
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { select, cx, icons, type SelectContract } from '@ds/core';

export interface SelectProps extends Omit<SelectContract, 'options'>, Omit<ComponentPropsWithoutRef<'select'>, keyof SelectContract | 'className' | 'size' | 'children'> {
  className?: string;
  /** Opciones (<option>). */
  children: ReactNode;
}

export function Select({ label, name, size, helper, invalid = false, required = false, disabled = false, className, children, id: idProp, ...rest }: SelectProps) {
  const auto = useId();
  const id = idProp ?? `field-${name}-${auto.replace(/:/g, '')}`;
  const helperId = helper ? `${id}-helper` : undefined;
  const c = select({ label, name, size, helper, invalid, required, disabled });
  return (
    <div className={cx(c.root, className)}>
      <label className={c.label} htmlFor={id}>
        {label}
      </label>
      <div className={c.field}>
        <select
          {...rest}
          className={c.control}
          id={id}
          name={name}
          required={required}
          disabled={disabled}
          aria-invalid={invalid ? 'true' : undefined}
          aria-describedby={helperId}
        >
          {children}
        </select>
        <span className={c.chevron} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false">
            <path d={icons.expand} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {helper && (
        <p className={c.helper} id={helperId}>
          {helper}
        </p>
      )}
    </div>
  );
}
