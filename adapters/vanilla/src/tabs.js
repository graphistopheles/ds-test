// Adaptador HTML sobre specs/components/tabs.spec.json (specs/requirements/tabs.a11y.md).
// `content.items`: array de { label, href, current } o un string separado por comas; "*" al final marca la actual.
import { tabs, cx } from '@ds/core';
import { attrs } from './_html.js';
import { renderTab } from './tab.js';

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toItems = (items) =>
  (Array.isArray(items) ? items : String(items ?? '').split(','))
    .map((i) => {
      if (typeof i === 'object' && i !== null) return i;
      const t = String(i).trim();
      const label = t.replace(/\*$/, '').trim();
      return { label, href: `#${slug(label)}`, current: t.endsWith('*') };
    })
    .filter((i) => i.label !== '');

export function renderTabs({ ariaLabel = 'Secciones', class: extra } = {}, { items } = {}) {
  const c = tabs();
  const links = toItems(items).map((i) => renderTab({ current: i.current === true, href: i.href }, { label: i.label })).join('');
  return `<nav${attrs({ class: cx(c.root, extra), 'aria-label': ariaLabel })}><div${attrs({ class: c.list })}>${links}</div></nav>`;
}
