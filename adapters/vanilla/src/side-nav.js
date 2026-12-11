// Adaptador HTML sobre specs/components/sidenav.spec.json (specs/requirements/sidenav.a11y.md).
// `content.items`: array de { label, href, current } o un string separado por comas; "*" al final marca la actual.
import { sideNav, cx } from '@ds/core';
import { attrs, esc } from './_html.js';
import { renderSideNavItem } from './side-nav-item.js';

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

export function renderSideNav({ ariaLabel = 'Principal', class: extra } = {}, { brand, items } = {}) {
  const c = sideNav();
  const links = toItems(items).map((i) => renderSideNavItem({ current: i.current === true, href: i.href }, { label: i.label })).join('');
  return `<nav${attrs({ class: cx(c.root, extra), 'aria-label': ariaLabel })}><div${attrs({ class: c.brand })}>${esc(brand)}</div><div${attrs({ class: c.list })}>${links}</div></nav>`;
}
