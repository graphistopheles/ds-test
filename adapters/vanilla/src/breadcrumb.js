// Adaptador HTML sobre specs/components/breadcrumb.spec.json (specs/requirements/breadcrumb.a11y.md).
// `content.items`: array de { label, href } o un string separado por comas ("Finanzas, Resumen"). Todo se escapa.
import { breadcrumb, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

const toItems = (items) =>
  (Array.isArray(items) ? items : String(items ?? '').split(','))
    .map((i) => (typeof i === 'object' && i !== null ? i : { label: String(i).trim(), href: '#' }))
    .filter((i) => i.label !== '');

/** `ariaLabel` (por defecto "Ruta") solo si la página tiene más de un breadcrumb: cada nav necesita un nombre único. */
export function renderBreadcrumb({ ariaLabel = 'Ruta', class: extra } = {}, { items } = {}) {
  const c = breadcrumb();
  const list = toItems(items);
  const li = list
    .map((item, i) =>
      i === list.length - 1
        ? `<li${attrs({ class: c.item })}><span${attrs({ class: c.current, 'aria-current': 'page' })}>${esc(item.label)}</span></li>`
        : `<li${attrs({ class: c.item })}><a${attrs({ class: c.link, href: safeHref(item.href) })}>${esc(item.label)}</a><span${attrs({ class: c.separator, 'aria-hidden': 'true' })}>/</span></li>`,
    )
    .join('');
  return `<nav${attrs({ class: cx(c.root, extra), 'aria-label': ariaLabel })}><ol${attrs({ class: c.list })}>${li}</ol></nav>`;
}
