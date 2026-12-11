// Adaptador HTML sobre specs/components/sectiontitle.spec.json (specs/requirements/sectiontitle.a11y.md).
import { sectionTitle, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderSectionTitle({ level = 'h2', actionLabel, actionHref, class: extra } = {}, { title } = {}) {
  const tag = level === 'h3' ? 'h3' : 'h2';
  const c = sectionTitle({ level: tag });
  const a = actionLabel && actionHref ? `<a${attrs({ class: c.action, href: safeHref(actionHref), 'aria-label': `${actionLabel}: ${title}` })}>${esc(actionLabel)}</a>` : '';
  return `<div${attrs({ class: cx(c.root, extra) })}><${tag}${attrs({ class: c.title })}>${esc(title)}</${tag}>${a}</div>`;
}
