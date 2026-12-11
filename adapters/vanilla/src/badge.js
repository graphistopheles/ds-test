// Adaptador HTML sobre specs/components/badge.spec.json (specs/requirements/badge.a11y.md).
import { badge, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

const DOT = '<svg viewBox="0 0 16 16" width="100%" height="100%" focusable="false"><circle cx="8" cy="8" r="3" fill="currentColor"/></svg>';

export function renderBadge({ tone, category, emphasis, dot = false, class: extra } = {}, { label } = {}) {
  const c = badge({ tone, category, emphasis, dot });
  const indicator = dot === true ? `<span${attrs({ class: c.indicator, 'aria-hidden': 'true' })}>${DOT}</span>` : '';
  return `<span${attrs({ class: cx(c.root, extra) })}>${indicator}${esc(label)}</span>`;
}
