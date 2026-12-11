'use client';
// Adaptador React sobre specs/components/textarea.spec.json (specs/requirements/textarea.a11y.md).
import { useId, type ComponentPropsWithoutRef } from 'react';
import { textarea, cx, type TextareaContract } from '@ds/core';

export interface TextareaProps extends TextareaContract, Omit<ComponentPropsWithoutRef<'textarea'>, keyof TextareaContract | 'className' | 'maxLength'> {
  className?: string;
  counter?: string;
}

export function Textarea({ label, name, placeholder, helper, maxlength, counter, invalid = false, required = false, disabled = false, className, id: idProp, rows = 4, ...rest }: TextareaProps) {
  const auto = useId();
  const id = idProp ?? `area-${name}-${auto.replace(/:/g, '')}`;
  const helperId = helper ? `${id}-helper` : undefined;
  const counterId = counter ? `${id}-counter` : undefined;
  const c = textarea({ label, name, invalid, required, disabled });
  return (
    <div className={cx(c.root, className)}>
      <label className={c.label} htmlFor={id}>
        {label}
      </label>
      <div className={c.field}>
        <textarea
          {...rest}
          className={c.control}
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          maxLength={maxlength ? Number(maxlength) : undefined}
          required={required}
          disabled={disabled}
          aria-invalid={invalid ? 'true' : undefined}
          aria-describedby={[helperId, counterId].filter(Boolean).join(' ') || undefined}
        />
      </div>
      {(helper || counter) && (
        <div className={c.footer}>
          {helper ? (
            <p className={c.helper} id={helperId}>
              {helper}
            </p>
          ) : (
            <span />
          )}
          {counter && (
            <p className={c.counter} id={counterId}>
              {counter}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
