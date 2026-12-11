// Adaptador HTML sobre specs/components/notice.spec.json (specs/requirements/notice.a11y.md).
import { notice, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderNotice({ class: extra } = {}, { title, body } = {}) {
  const c = notice();
  return `<div${attrs({ class: cx(c.root, extra) })}><p${attrs({ class: c.title })}>${esc(title)}</p><p${attrs({ class: c.body })}>${esc(body)}</p></div>`;
}
