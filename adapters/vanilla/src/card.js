// Adaptador HTML sobre specs/components/card.spec.json (specs/requirements/card.a11y.md).
// Textos (title, description) se escapan; eyebrow, footer y body son HTML de confianza (p. ej. renderBadge()).
// card.a11y: una card interactiva es un único enlace sin controles dentro; por eso con interactive + href no se pinta footer.
import { card, cx, devWarn, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderCard({ padding, size, width, interactive = false, href, selected = false, headingLevel = 'h3', class: extra } = {}, { eyebrow, title, description, footer, body } = {}) {
  const isLink = Boolean(interactive && href);
  if (isLink && (footer || body)) devWarn('Card interactiva: se omiten footer y body (una card enlace no contiene otros controles).');
  if (interactive && !href) devWarn('Card interactive sin href: se pinta como card normal.');
  const c = card({ padding, size, width, interactive: isLink, href, selected });
  const h = ['h2', 'h3', 'h4'].includes(headingLevel) ? headingLevel : 'h3';
  const inner = [
    eyebrow ? `<div${attrs({ class: c.eyebrow })}>${eyebrow}</div>` : '',
    `<${h}${attrs({ class: c.title })}>${esc(title)}</${h}>`,
    description ? `<p${attrs({ class: c.description })}>${esc(description)}</p>` : '',
    isLink ? '' : (body ?? ''),
    footer && !isLink ? `<div${attrs({ class: c.footer })}>${footer}</div>` : '',
  ].join('');
  if (isLink) return `<a${attrs({ class: cx(c.root, extra), href: safeHref(href), 'aria-current': selected ? 'true' : undefined })}>${inner}</a>`;
  return `<article${attrs({ class: cx(c.root, extra) })}>${inner}</article>`;
}
