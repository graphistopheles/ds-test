// Adaptador React sobre specs/components/sectiontitle.spec.json (specs/requirements/sectiontitle.a11y.md).
import type { ElementType } from 'react';
import { sectionTitle, cx, safeHref, type SectionTitleContract } from '@ds/core';

export interface SectionTitleProps extends SectionTitleContract {
  className?: string;
  title: string;
  linkAs?: ElementType;
}

export function SectionTitle({ level = 'h2', title, actionLabel, actionHref, className, linkAs }: SectionTitleProps) {
  const c = sectionTitle({ level });
  const Heading = level;
  const Anchor = linkAs ?? 'a';
  return (
    <div className={cx(c.root, className)}>
      <Heading className={c.title}>{title}</Heading>
      {actionLabel && actionHref ? (
        <Anchor className={c.action} href={safeHref(actionHref)} aria-label={`${actionLabel}: ${title}`}>
          {actionLabel}
        </Anchor>
      ) : null}
    </div>
  );
}
