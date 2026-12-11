// Adaptador HTML sobre specs/components/stat.spec.json (specs/requirements/stat.a11y.md). Todo el contenido se escapa.
import { stat, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderStat({ size, highlight, trend, class: extra } = {}, { label, value, total, caption } = {}) {
  const c = stat({ size, highlight, trend });
  return `<div${attrs({ class: cx(c.root, extra) })}><p${attrs({ class: c.label })}>${esc(label)}</p><p${attrs({ class: c.value })}>${esc(value)}${total ? `<span${attrs({ class: c.total })}>${esc(total)}</span>` : ''}</p>${caption ? `<p${attrs({ class: c.caption })}>${esc(caption)}</p>` : ''}</div>`;
}
