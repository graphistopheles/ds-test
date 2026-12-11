// Adaptador HTML sobre specs/components/tabbar.spec.json (specs/requirements/tabbar.a11y.md).
// `content.items`: array de { label, href, icon, current } o un string separado por comas; "*" al final marca la actual.
import { tabBar, cx } from '@ds/core';
import { attrs } from './_html.js';
import { renderTabBarItem } from './tab-bar-item.js';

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

export function renderTabBar({ ariaLabel = 'Principal', class: extra } = {}, { items } = {}) {
  const links = toItems(items).map((i) => renderTabBarItem({ current: i.current === true, href: i.href }, { label: i.label, icon: i.icon })).join('');
  return `<nav${attrs({ class: cx(tabBar().root, extra), 'aria-label': ariaLabel })}>${links}</nav>`;
}
