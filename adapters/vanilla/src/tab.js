// Adaptador HTML sobre specs/components/tab.spec.json (specs/requirements/tabs.a11y.md). El texto se escapa.
import { tab, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderTab({ current = false, href, class: extra } = {}, { label } = {}) {
  const on = current === true;
  return `<a${attrs({ class: cx(tab({ current: on, href }).root, extra), href: safeHref(href), 'aria-current': on ? 'page' : undefined })}>${esc(label)}</a>`;
}
