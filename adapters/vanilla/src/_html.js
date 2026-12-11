// Utilidades del adaptador HTML: escape y atributos. Sin dependencias; funciona en el navegador y en Node (SSR, plantillas).
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** attrs({ href: '/x', disabled: true, hidden: false }) → ' href="/x" disabled' */
export const attrs = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`))
    .join('');

/** Convierte un string HTML en nodos del DOM (navegador). */
export function toElement(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
