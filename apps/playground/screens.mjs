// Dibuja los contratos de pantalla (ADR-0007) en HTML: una página por estado, solo con instancias de componentes.
import { isNodes } from '../../scripts/lib/screens.mjs';

const cssVar = (t) => `var(--${t.replace(/\./g, '-')})`;
export const STATE_LABEL = { default: 'Normal', empty: 'Vacía', loading: 'Cargando', error: 'Con error' };
export const screenFile = (screen, state) => `${screen.name.toLowerCase()}-${state}.html`;

export function renderScreenPage({ screen, state, lang, html, RENDER, copy }) {
  const { esc } = html;
  const text = (v) => (typeof v === 'string' ? v.replace(/^\{(copy\..+)\}$/, (_, k) => copy[k] ?? k) : v);
  const value = (v) => {
    if (isNodes(v)) return v.map(node).join('');
    if (Array.isArray(v)) return v.map((i) => ({ ...i, icon: i.icon ? html.renderIcon({ name: i.icon, size: 'lg' }) : undefined }));
    return text(v);
  };
  const node = (n) => {
    if (n.app) return `<div class="sc-app"><strong>${esc(n.app)}</strong><span>La arma la app</span></div>`;
    if (n.layout) return `<div class="sc-${n.layout}" style="gap: ${cssVar(n.gap)}">${n.children.map(node).join('')}</div>`;
    return html[RENDER[n.component]](n.props ?? {}, Object.fromEntries(Object.entries(n.content ?? {}).map(([k, v]) => [k, value(v)])));
  };
  const r = screen.states[state];
  const l = screen.layout;
  return `<!doctype html>
<html lang="${lang}"${screen.product ? ` data-product="${screen.product}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(screen.title)} · ${STATE_LABEL[state]}</title>
<link rel="stylesheet" href="../ds.css">
<link rel="stylesheet" href="../screens.css">
<script>try { var t = localStorage.getItem('ds-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}</script>
</head>
<body class="sc-body">
<div class="sc-screen" style="max-width: ${cssVar(l.container)}">
${r.header ? `<header>${r.header.map(node).join('')}</header>` : ''}
<main class="sc-main"${state === 'loading' ? ' aria-live="polite"' : ''} style="padding: ${cssVar(l['padding-block'])} ${cssVar(l['padding-inline'])}; gap: ${cssVar(l.gap)}">
<h1 class="sc-hidden">${esc(screen.title)}</h1>
${r.main.map(node).join('\n')}
</main>
${r.nav ? `<footer class="sc-nav">${r.nav.map(node).join('')}</footer>` : ''}
</div>
</body>
</html>
`;
}
