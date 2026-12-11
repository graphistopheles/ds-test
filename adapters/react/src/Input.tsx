'use client';
// Adaptador React sobre specs/components/input.spec.json (specs/requirements/input.a11y.md).
// 'use client': control de formulario que recibe handlers (onChange, onBlur) desde la app. En Next.js (App Router) puede
// usarse desde un Server Component; en Vite y otros bundlers la directiva no tiene efecto.
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { input, cx, type InputContract } from '@ds/core';

/** input.a11y: type y autocomplete correctos. Si no se indica, se deduce del type cuando hay un valor estándar. */
const AUTOCOMPLETE_BY_TYPE: Partial<Record<NonNullable<InputContract['type']>, string>> = { email: 'email', url: 'url', password: 'current-password' };
/** number: teclado decimal en móviles (input.a11y). */
const INPUT_MODE: Partial<Record<NonNullable<InputContract['type']>, ComponentPropsWithoutRef<'input'>['inputMode']>> = { number: 'decimal' };

export interface InputProps extends InputContract, Omit<ComponentPropsWithoutRef<'input'>, keyof InputContract | 'className' | 'size'> {
  className?: string;
  /** Icono decorativo delante del valor. Se marca aria-hidden. */
  icon?: ReactNode;
}

export function Input({ label, name, type = 'text', size, placeholder, helper, invalid = false, required = false, disabled = false, className, icon, id: idProp, autoComplete, inputMode, ...rest }: InputProps) {
  const auto = useId();
  const id = idProp ?? `field-${name}-${auto.replace(/:/g, '')}`;
  const helperId = helper ? `${id}-helper` : undefined;
  const c = input({ label, name, type, size, placeholder, helper, invalid, required, disabled });
  return (
    <div className={cx(c.root, className)}>
      <label className={c.label} htmlFor={id}>
        {label}
      </label>
      <div className={c.field}>
        {icon != null && (
          <span className={c.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          {...rest}
          className={c.control}
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete ?? AUTOCOMPLETE_BY_TYPE[type]}
          inputMode={inputMode ?? INPUT_MODE[type]}
          aria-invalid={invalid ? 'true' : undefined}
          aria-describedby={helperId}
        />
      </div>
      {helper && (
        <p className={c.helper} id={helperId}>
          {helper}
        </p>
      )}
    </div>
  );
}
