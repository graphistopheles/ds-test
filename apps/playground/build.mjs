// Playground: guía viva del design system en HTML puro, construida desde los contratos y los tokens.
// Es a la vez documentación (tokens, componentes, snippets por framework) y prueba de que el adaptador HTML
// funciona igual en Node (este build) y en el navegador (controles interactivos).
//   node apps/playground/build.mjs   → apps/playground/dist (lo publica GitHub Pages)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { components } from '../../packages/core/src/index.js';
import * as html from '../../adapters/vanilla/src/index.js';
import { loadScreens } from '../../scripts/lib/screens.mjs';
import { renderScreenPage, screenFile, STATE_LABEL } from './screens.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DIST = path.join(HERE, 'dist');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const CONFIG = JSON.parse(read('ds.config.json'));
const PKG = JSON.parse(read('package.json'));
const { tokens, modes } = JSON.parse(read('packages/tokens/dist/tokens.json'));
const specs = Object.fromEntries(fs.readdirSync(path.join(ROOT, 'specs/components')).filter((f) => f.endsWith('.spec.json')).map((f) => { const s = JSON.parse(read(`specs/components/${f}`)); return [s.name, s]; }));
const { esc } = html;
const repoUrl = CONFIG.github?.owner && CONFIG.github?.repo ? `https://github.com/${CONFIG.github.owner}/${CONFIG.github.repo}` : null;

let uid = 0;
const id = (p) => `${p}-${++uid}`;
const RENDER = { Button: 'renderButton', Input: 'renderInput', Select: 'renderSelect', Stat: 'renderStat', Note: 'renderNote', Breadcrumb: 'renderBreadcrumb', Tab: 'renderTab', Tabs: 'renderTabs', SideNav: 'renderSideNav', SideNavItem: 'renderSideNavItem', Checkbox: 'renderCheckbox', Table: 'renderTable', TableHeaderCell: 'renderTableHeaderCell', TableCell: 'renderTableCell', Card: 'renderCard', Badge: 'renderBadge', SectionTitle: 'renderSectionTitle', SegmentOption: 'renderSegmentOption', SegmentedControl: 'renderSegmentedControl', TabBar: 'renderTabBar', TabBarItem: 'renderTabBarItem', ProgressBar: 'renderProgressBar', ProgressRing: 'renderProgressRing', Icon: 'renderIcon', Logo: 'renderLogo', Avatar: 'renderAvatar', ListRow: 'renderListRow', ScreenHeader: 'renderScreenHeader', Textarea: 'renderTextarea', Notice: 'renderNotice', Step: 'renderStep', Stepper: 'renderStepper' };
// Campos de formulario: id único por render y label que describe la variante.
const FIELD = new Set(['Input', 'Select', 'Textarea']);
// Navegaciones: en el playground conviven varias, cada una con nombre único (axe landmark-unique).
const NAV = new Set(['Breadcrumb', 'Tabs', 'SideNav', 'TabBar', 'SegmentedControl', 'Stepper']);
// El playground ya tiene su h1: aquí el título de ScreenHeader baja a h4 (axe page-has-heading-one y heading-order).
const render = (name, props, content) => (name === 'Step' ? `<ol role="list">${renderRaw(name, props, content)}</ol>` : name === 'ScreenHeader' ? renderRaw(name, props, content).replaceAll('<h1', '<h4').replaceAll('</h1>', '</h4>') : renderRaw(name, props, content));
const renderRaw = (name, props, content) => html[RENDER[name]]?.(NAV.has(name) ? { ...props, ariaLabel: `${name} ${++uid}` } : props, content) ?? `<p>Sin adaptador HTML para ${esc(name)}</p>`;

// ---------- snippets por framework (generados desde props + contenido del ejemplo) ----------
const childSlot = (name) => (specs[name].props.label?.type === 'slot' ? 'label' : null);
const attr = {
  jsx: (k, v) => (v === true ? k : typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`),
  vue: (k, v) => (typeof v === 'string' ? `${k}="${v}"` : `:${k}="${JSON.stringify(v)}"`),
  angular: (k, v) => (typeof v === 'string' ? `${k}="${v}"` : `[${k}]="${JSON.stringify(v)}"`),
};
function tag(kind, tagName, name, props, content, drop = []) {
  const child = childSlot(name);
  const all = { ...props };
  for (const [k, v] of Object.entries(content ?? {})) if (k !== child) all[k] = v;
  for (const k of drop) delete all[k];
  const a = Object.entries(all).map(([k, v]) => attr[kind](k, v)).join(' ');
  const open = `<${tagName}${a ? ' ' + a : ''}`;
  return child && content?.[child] ? `${open}>${content[child]}</${tagName}>` : `${open} />`;
}
const snippets = (name, props, content) => ({
  HTML: render(name, props, content),
  React: tag('jsx', name, name, props, content),
  Astro: tag('jsx', name, name, props, content),
  Vue: tag('vue', `Ds${name}`, name, props, content),
  Angular: tag('angular', `ds-${name.toLowerCase()}`, name, props, content),
  'React Native': tag('jsx', name, name, props, content, ['href', 'type', 'name']),
});
function codeTabs(sn) {
  const base = id('tabs');
  const names = Object.keys(sn);
  return `<div class="pg-code">
  <div class="pg-tabs" role="tablist" aria-label="Código por framework">
${names.map((n, i) => `    <button type="button" role="tab" class="pg-tab" id="${base}-t${i}" aria-controls="${base}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${n}</button>`).join('\n')}
  </div>
${names.map((n, i) => `  <div class="pg-panel" role="tabpanel" id="${base}-p${i}" aria-labelledby="${base}-t${i}" tabindex="0"${i ? ' hidden' : ''}><pre><code>${esc(sn[n])}</code></pre><button type="button" class="pg-copy" data-copy>Copiar</button></div>`).join('\n')}
</div>`;
}

// ---------- tokens ----------
const sem = tokens.filter((t) => t.tier === 'semantic');
const dark = new Map((modes.dark?.tokens ?? []).map((t) => [t.path, t]));
const mobile = new Map((modes.mobile?.tokens ?? []).map((t) => [t.path, t]));
const colorGroup = (g, label) => {
  const list = sem.filter((t) => t.path.startsWith(`color.${g}.`));
  return `<h3>${label}</h3>
<ul class="pg-swatches">
${list.map((t) => `  <li class="pg-swatch"><span class="pg-chip" style="background: var(${t.css})"></span><span class="pg-swatch-text"><code>${t.path}</code><span class="pg-meta">${esc(t.ref)}${dark.get(t.path) ? ` · dark: ${esc(dark.get(t.path).ref)}` : ''}</span></span></li>`).join('\n')}
</ul>`;
};
const table = (rows, head) => `<div class="pg-table-wrap"><table class="pg-table"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
const spaceRows = sem.filter((t) => /^(space|size)\./.test(t.path) && !t.path.startsWith('size.container')).map((t) => [`<code>${t.path}</code>`, `<span class="pg-bar" style="width: var(${t.css})"></span>`, `<code>${esc(t.value)}</code>`]);
const typeStyles = [...new Set(sem.filter((t) => t.path.startsWith('typography.') && !t.path.startsWith('typography.family')).map((t) => t.path.split('.')[1]))];
const typeRows = typeStyles.map((s) => {
  const v = (p) => tokens.find((t) => t.path === `typography.${s}.${p}`)?.value;
  const css = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'].map((p) => `${p}: var(--typography-${s}-${p})`).join('; ');
  const m = mobile.get(`typography.${s}.font-size`);
  return [`<code>typography.${s}</code>`, `<span class="pg-type" style="${css}">El contrato manda</span>`, `<code>${esc(v('font-size'))} / ${esc(v('line-height'))} · ${esc(v('font-weight'))}${m ? ` · móvil ${esc(m.value)}` : ''}</code>`];
});
const radiusRows = sem.filter((t) => /^(radius|border-width|shadow)\./.test(t.path)).map((t) => [
  `<code>${t.path}</code>`,
  t.path.startsWith('shadow') ? `<span class="pg-box" style="box-shadow: var(${t.css})"></span>` : t.path.startsWith('radius') ? `<span class="pg-box" style="border-radius: var(${t.css})"></span>` : `<span class="pg-box" style="border-width: var(${t.css})"></span>`,
  `<code>${esc(t.value)}</code>`,
]);
const copyRows = sem.filter((t) => t.path.startsWith('copy.')).map((t) => [`<code>${t.path}</code>`, esc(t.value)]);

// ---------- componentes ----------
function componentSection(name) {
  const spec = specs[name];
  const entry = components[name];
  const sid = `c-${name.toLowerCase()}`;
  const firstContent = spec.examples?.[0]?.content ?? {};
  const baseProps = { ...(spec.examples?.[0]?.props ?? {}) };
  const matrix = entry.modifiers.map((prop) => {
    const p = spec.props[prop];
    const values = p.type === 'boolean' ? [false, true] : p.values;
    return `<div class="pg-matrix-row"><p class="pg-matrix-label"><code>${prop}</code></p><div class="pg-row">${values
      .map((v) => {
        const props = { ...baseProps, [prop]: v };
        if (FIELD.has(name)) props.id = id('m');
        const content = childSlot(name) ? { ...firstContent, label: String(v) } : name === 'Card' ? { ...firstContent, title: `${prop}: ${v}` } : firstContent;
        if (FIELD.has(name)) props.label = `${prop}: ${v}`;
        return render(name, props, content);
      })
      .join('')}</div></div>`;
  });
  const examples = (spec.examples ?? []).map((ex) => {
    const props = { ...ex.props };
    if (FIELD.has(name)) props.id = id('ex');
    const clean = { ...ex.props };
    return `<figure class="pg-example">
  <figcaption>${esc(ex.name)}</figcaption>
  <div class="pg-preview">${render(name, props, ex.content)}</div>
  ${codeTabs(snippets(name, clean, ex.content))}
</figure>`;
  });
  const controls = Object.entries(spec.props)
    .filter(([, p]) => p.type === 'enum' || p.type === 'boolean' || p.type === 'slot' || (p.type === 'string' && p.required))
    .map(([k, p]) => {
      const fid = `${sid}-ctl-${k}`;
      if (p.type === 'enum') return `<label class="pg-ctl" for="${fid}">${k}<select id="${fid}" data-prop="${k}">${p.values.map((v) => `<option${v === p.default ? ' selected' : ''}>${v}</option>`).join('')}</select></label>`;
      if (p.type === 'boolean') return `<label class="pg-ctl pg-ctl-check" for="${fid}"><input type="checkbox" id="${fid}" data-prop="${k}"${p.default ? ' checked' : ''}>${k}</label>`;
      const val = ex0(spec, k);
      return `<label class="pg-ctl" for="${fid}">${k}<input type="text" id="${fid}" data-${p.type === 'slot' ? 'slot' : 'prop'}="${k}" value="${esc(val)}"></label>`;
    });
  return `<section class="pg-section" id="${sid}" aria-labelledby="${sid}-h">
  <h3 id="${sid}-h">${name} <span class="pg-version">${spec.version} · ${spec.status}</span></h3>
  <p class="pg-lead">${esc(spec.purpose)}</p>
  <p class="pg-meta">Contrato: <code>specs/components/${name.toLowerCase()}.spec.json</code> · Requisitos: ${(spec.requirements ?? []).map((r) => `<code>specs/${r}</code>`).join(', ')}</p>
  <h4>Prueba las props</h4>
  <div class="pg-live" data-component="${name}" data-render="${RENDER[name]}">
    <form class="pg-controls" aria-label="Props de ${name}">${controls.join('')}</form>
    <div class="pg-preview" data-live-preview aria-live="polite">${render(name, FIELD.has(name) ? { ...defaultsWithRequired(spec), id: `${sid}-live` } : defaultsWithRequired(spec), liveContent(spec))}</div>
    <pre class="pg-live-code"><code data-live-code></code></pre>
  </div>
  <h4>Variantes</h4>
  <div class="pg-matrix">${matrix.join('')}</div>
  <h4>Ejemplos del contrato</h4>
  ${examples.join('\n')}
</section>`;
}
function ex0(spec, k) {
  for (const ex of spec.examples ?? []) {
    if (ex.content?.[k] !== undefined) return ex.content[k];
    if (ex.props?.[k] !== undefined) return ex.props[k];
  }
  return spec.props[k]?.required ? k : '';
}
function defaultsWithRequired(spec) {
  const out = {};
  for (const [k, p] of Object.entries(spec.props)) if (p.type === 'string' && p.required) out[k] = ex0(spec, k);
  // El máximo va con su dato: sin él, 328 de 340 se vería como 100 %.
  if (spec.props.value && spec.props.max) out.max = ex0(spec, 'max');
  // La vista previa va dentro de una sección h3: el encabezado no puede subir a h2 (axe heading-order).
  if (spec.name === 'SectionTitle') out.level = 'h3';
  return out;
}
const liveContent = (spec) => Object.fromEntries(Object.entries(spec.props).filter(([, p]) => p.type === 'slot').map(([k]) => [k, ex0(spec, k)]));

const FRAMEWORKS = [
  ['HTML puro', 'npm run add:app -- --framework vanilla --name web', '<link rel="stylesheet" href="…/ds.css">'],
  ['React (Vite)', 'npm run add:app -- --framework react --name web', "import { Button } from './ds';"],
  ['Next.js', 'npm run add:app -- --framework next --name web', "import { Button } from '@/ds';"],
  ['Astro', 'npm run add:app -- --framework astro --name web', "import { Button } from '../ds';"],
  ['Vue (Vite)', 'npm run add:app -- --framework vue --name web', "import { DsButton } from './ds';"],
  ['Angular', 'npm run add:app -- --framework angular --name web', "imports: [...DS_COMPONENTS]"],
  ['React Native (Expo)', 'npm run add:app -- --framework react-native --name mobile', "import { Button } from './ds';"],
];

const names = Object.keys(specs);
const screens = loadScreens().map((s) => s.screen);
function screenSection(s) {
  const sid = `s-${s.name.toLowerCase()}`;
  const pages = Object.keys(s.states).map((st) => [st, `pantallas/${screenFile(s, st)}`]);
  return `<section class="pg-section" id="${sid}" aria-labelledby="${sid}-h">
  <h3 id="${sid}-h">${esc(s.name)} <span class="pg-version">${s.version} · ${s.status}</span></h3>
  <p class="pg-lead">${esc(s.purpose)}</p>
  <p class="pg-meta">Contrato: <code>specs/screens/${s.name.toLowerCase()}.screen.json</code> · Figma: ${esc(s.figma.page)}, ${esc(s.figma.frame)} (${esc(s.figma.nodeId)})</p>
  <label class="pg-ctl" for="${sid}-state">Estado<select id="${sid}-state" data-screen-state="${sid}-view">${pages.map(([st, href]) => `<option value="${href}">${STATE_LABEL[st]}</option>`).join('')}</select></label>
  <div class="pg-screen" id="${sid}-view" data-screen-title="Pantalla ${esc(s.name)}"><a href="${pages[0][1]}">Abrir la pantalla</a></div>
  ${s.differences?.length ? `<h4>Diferencias conocidas con Figma</h4><ul>${s.differences.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
</section>`;
}
const page = `<!doctype html>
<html lang="${CONFIG.language ?? 'es'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(CONFIG.name)} · Playground</title>
<meta name="description" content="Guía viva de ${esc(CONFIG.name)}: tokens, componentes y snippets generados desde los contratos.">
<link rel="stylesheet" href="./ds.css">
<link rel="stylesheet" href="./playground.css">
<script type="importmap">{ "imports": { "${CONFIG.scope}/core": "./js/core/index.js" } }</script>
<script>try { var t = localStorage.getItem('ds-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}</script>
</head>
<body>
<a class="pg-skip" href="#contenido">Saltar al contenido</a>
<header class="pg-header">
  <div class="pg-container pg-header-row">
    <p class="pg-brand">${esc(CONFIG.name)} <span class="pg-version">v${esc(PKG.version)}</span></p>
    <nav aria-label="Secciones">
      <ul class="pg-nav">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#tokens">Tokens</a></li>
        <li><a href="#componentes">Componentes</a></li>
        <li><a href="#pantallas">Pantallas</a></li>
        ${repoUrl ? `<li><a href="${repoUrl}">Repositorio</a></li>` : ''}
      </ul>
    </nav>
    <label class="pg-theme" for="pg-theme">Tema
      <select id="pg-theme">
        <option value="">Sistema</option>
        <option value="light">Claro</option>
        ${modes.dark ? '<option value="dark">Oscuro</option>' : ''}
      </select>
    </label>
  </div>
</header>
<main id="contenido" class="pg-container pg-main">
  <section class="pg-hero" id="inicio" aria-labelledby="inicio-h">
    <h1 id="inicio-h">${esc(CONFIG.name)}</h1>
    <p class="pg-lead">Esta página se genera desde <code>/specs</code>: los mismos contratos que alimentan Figma y cada framework. Si algo se ve distinto aquí que en Figma, el informe de coherencia lo detecta.</p>
    <ul class="pg-facts">
      <li><strong>${tokens.filter((t) => t.tier === 'primitive').length}</strong> primitivos</li>
      <li><strong>${sem.length}</strong> semánticos</li>
      <li><strong>${names.length}</strong> componentes</li>
      <li><strong>${Object.keys(modes).length}</strong> modos (${Object.keys(modes).join(', ')})</li>
    </ul>
    <h2>Úsalo en tu framework</h2>
    ${table(FRAMEWORKS.map(([n, cmd, use]) => [n, `<code>${esc(cmd)}</code>`, `<code>${esc(use)}</code>`]), ['Framework', 'Crear app conectada', 'Importar'])}
  </section>

  <section class="pg-section" id="tokens" aria-labelledby="tokens-h">
    <h2 id="tokens-h">Tokens semánticos</h2>
    <p class="pg-lead">Los componentes y las apps solo consumen esta capa. Cada token muestra su alias primitivo${modes.dark ? ' y el del tema oscuro' : ''}.</p>
    ${colorGroup('bg', 'Fondos')}
    ${colorGroup('text', 'Texto')}
    ${colorGroup('border', 'Bordes')}
    ${colorGroup('icon', 'Iconos')}
    ${colorGroup('data', 'Datos')}
    <h3>Espaciado y tamaños</h3>
    ${table(spaceRows, ['Token', 'Muestra', 'Valor'])}
    <h3>Tipografía</h3>
    ${table(typeRows, ['Estilo', 'Muestra', 'Valor'])}
    <h3>Radios, bordes y elevación</h3>
    ${table(radiusRows, ['Token', 'Muestra', 'Valor'])}
    <h3>Textos recurrentes (copy)</h3>
    ${table(copyRows, ['Token', 'Texto'])}
  </section>

  <section class="pg-section" id="componentes" aria-labelledby="componentes-h">
    <h2 id="componentes-h">Componentes</h2>
    <ul class="pg-index">${names.map((n) => `<li><a href="#c-${n.toLowerCase()}">${n}</a></li>`).join('')}</ul>
    ${names.map(componentSection).join('\n')}
  </section>

  <section class="pg-section" id="pantallas" aria-labelledby="pantallas-h">
    <h2 id="pantallas-h">Pantallas</h2>
    ${screens.map(screenSection).join('\n')}
  </section>
</main>
<footer class="pg-footer">
  <div class="pg-container">
    <p>Generado por <code>apps/playground/build.mjs</code> desde los contratos. No editar a mano: cambia <code>/specs</code> y ejecuta <code>npm run build</code>.</p>
  </div>
</footer>
<script type="application/json" id="pg-specs">${JSON.stringify(Object.fromEntries(names.map((n) => [n, { props: specs[n].props }]))).replace(/</g, '\\u003c')}</script>
<script type="module" src="./js/playground.js"></script>
</body>
</html>
`;

// ---------- escritura ----------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'js/core'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'js/vanilla'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'index.html'), page);
fs.copyFileSync(path.join(ROOT, 'packages/css/dist/ds.css'), path.join(DIST, 'ds.css'));
fs.copyFileSync(path.join(HERE, 'src/playground.css'), path.join(DIST, 'playground.css'));
fs.copyFileSync(path.join(HERE, 'src/playground.js'), path.join(DIST, 'js/playground.js'));
for (const f of fs.readdirSync(path.join(ROOT, 'packages/core/src')).filter((f) => f.endsWith('.js'))) fs.copyFileSync(path.join(ROOT, 'packages/core/src', f), path.join(DIST, 'js/core', f));
for (const f of fs.readdirSync(path.join(ROOT, 'adapters/vanilla/src')).filter((f) => f.endsWith('.js'))) fs.copyFileSync(path.join(ROOT, 'adapters/vanilla/src', f), path.join(DIST, 'js/vanilla', f));
fs.copyFileSync(path.join(HERE, 'src/screens.css'), path.join(DIST, 'screens.css'));
fs.mkdirSync(path.join(DIST, 'pantallas'), { recursive: true });
const copy = Object.fromEntries(sem.filter((t) => t.path.startsWith('copy.')).map((t) => [t.path, t.value]));
for (const screen of screens) for (const state of Object.keys(screen.states)) fs.writeFileSync(path.join(DIST, 'pantallas', screenFile(screen, state)), renderScreenPage({ screen, state, lang: CONFIG.language ?? 'es', html, RENDER, copy }));
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
console.log(`✔ playground → apps/playground/dist (${names.length} componentes, ${sem.length} tokens semánticos)`);
