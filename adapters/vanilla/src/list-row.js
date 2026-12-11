// Adaptador HTML sobre specs/components/listrow.spec.json (specs/requirements/listrow.a11y.md).
// `content.trailing` es HTML de confianza (p. ej. renderBadge).
import { listRow, cx, safeHref, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

const ARROW = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${icons.forward}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderListRow({ href, class: extra } = {}, { label, value, trailing } = {}) {
  const c = listRow({ href });
  const tag = href ? 'a' : 'div';
  const end = trailing ? `<span${attrs({ class: c.trailing })}>${trailing}</span>` : value ? `<span${attrs({ class: c.value })}>${esc(value)}</span>` : '';
  const arrow = href ? `<span${attrs({ class: c.arrow, 'aria-hidden': 'true' })}>${ARROW}</span>` : '';
  return `<${tag}${attrs({ class: cx(c.root, extra), href: safeHref(href) })}><span${attrs({ class: c.label })}>${esc(label)}</span> ${end}${arrow}</${tag}>`;
}
