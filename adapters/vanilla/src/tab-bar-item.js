// Adaptador HTML sobre specs/components/tabbaritem.spec.json (specs/requirements/tabbar.a11y.md).
// El texto se escapa; `content.icon` es HTML de confianza (SVG propio), nunca entrada de usuario.
import { tabBarItem, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderTabBarItem({ current = false, href, class: extra } = {}, { label, icon } = {}) {
  const on = current === true;
  const c = tabBarItem({ current: on, href });
  const i = icon ? `<span${attrs({ class: c.icon, 'aria-hidden': 'true' })}>${icon}</span>` : '';
  return `<a${attrs({ class: cx(c.root, extra), href: safeHref(href), 'aria-current': on ? 'page' : undefined })}>${i}<span${attrs({ class: c.label })}>${esc(label)}</span></a>`;
}
