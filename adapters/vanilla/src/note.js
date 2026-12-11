// Adaptador HTML sobre specs/components/note.spec.json (specs/requirements/note.a11y.md). El texto se escapa.
import { note, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderNote({ live = false, class: extra } = {}, { text } = {}) {
  return `<p${attrs({ class: cx(note().root, extra), role: live === true ? 'status' : undefined })}>${esc(text)}</p>`;
}
