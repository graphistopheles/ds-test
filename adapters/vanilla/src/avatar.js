// Adaptador HTML sobre specs/components/avatar.spec.json (specs/requirements/avatar.a11y.md).
import { avatar, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

/** decorative: el nombre ya está escrito al lado. */
export function renderAvatar({ size, name, decorative = false, class: extra } = {}, { initials } = {}) {
  const c = avatar({ size, name });
  const a11y = decorative ? { 'aria-hidden': 'true' } : { role: 'img', 'aria-label': name };
  return `<span${attrs({ class: cx(c.root, extra), ...a11y })}><span${attrs({ class: c.initials, 'aria-hidden': 'true' })}>${esc(initials)}</span></span>`;
}
