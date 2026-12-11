// Adaptador React sobre specs/components/card.spec.json (specs/requirements/card.a11y.md).
import type { ElementType, ReactNode } from 'react';
import { card, cx, devWarn, safeHref, type CardContract } from '@ds/core';

export interface CardProps extends CardContract {
  className?: string;
  /** Nivel del encabezado según la jerarquía de la página (el estilo no cambia). */
  headingLevel?: 'h2' | 'h3' | 'h4';
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  /** Contenido libre del panel (slot body del contrato). */
  children?: ReactNode;
  /** Componente para enlaces del router. Solo aplica con `interactive` y `href`. */
  linkAs?: ElementType;
}

export function Card({ padding, size, width, interactive = false, href, selected = false, headingLevel = 'h3', eyebrow, title, description, footer, children, className, linkAs }: CardProps) {
  // card.a11y: interactiva = un único enlace sin controles dentro. Sin href no hay enlace, así que no se marca como interactiva.
  const isLink = Boolean(interactive && href);
  if (isLink && (footer != null || children != null)) devWarn('Card interactiva: se omiten footer y children (una card enlace no contiene otros controles).');
  const c = card({ padding, size, width, interactive: isLink, href, selected });
  const Heading = headingLevel;
  const content = (
    <>
      {eyebrow != null && <div className={c.eyebrow}>{eyebrow}</div>}
      <Heading className={c.title}>{title}</Heading>
      {description != null && <p className={c.description}>{description}</p>}
      {!isLink && children}
      {!isLink && footer != null && <div className={c.footer}>{footer}</div>}
    </>
  );
  if (isLink) {
    const Anchor = linkAs ?? 'a';
    return (
      <Anchor className={cx(c.root, className)} href={safeHref(href)} aria-current={selected ? 'true' : undefined}>
        {content}
      </Anchor>
    );
  }
  return <article className={cx(c.root, className)}>{content}</article>;
}
