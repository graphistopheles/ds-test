// Adaptador HTML sobre specs/components/screenheader.spec.json (specs/requirements/screenheader.a11y.md).
// `content.action` es HTML de confianza (un botón de icono).
import { screenHeader, cx, safeHref, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

const BACK = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${icons.back}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderScreenHeader({ backHref, backLabel = 'Volver', class: extra } = {}, { title, action } = {}) {
  const c = screenHeader();
  const back = backHref ? `<a${attrs({ class: c.back, href: safeHref(backHref), 'aria-label': backLabel })}><span${attrs({ class: c.backIcon, 'aria-hidden': 'true' })}>${BACK}</span></a>` : '';
  return `<header${attrs({ class: cx(c.root, extra) })}>${back}<h1${attrs({ class: c.title })}>${esc(title)}</h1>${action ? `<div${attrs({ class: c.action })}>${action}</div>` : ''}</header>`;
}
