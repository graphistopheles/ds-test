// Adaptador HTML sobre specs/components/sidenavitem.spec.json (specs/requirements/sidenav.a11y.md). El texto se escapa.
import { sideNavItem, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderSideNavItem({ current = false, href, class: extra } = {}, { label } = {}) {
  const on = current === true;
  return `<a${attrs({ class: cx(sideNavItem({ current: on, href }).root, extra), href: safeHref(href), 'aria-current': on ? 'page' : undefined })}>${esc(label)}</a>`;
}
