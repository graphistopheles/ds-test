// Accesibilidad: axe sobre el playground completo (todas las variantes y ejemplos de cada contrato, en HTML real)
// y requisitos MUST de specs/requirements que se pueden comprobar sobre el marcado del adaptador HTML.
// El contraste no se mide aquí (jsdom no calcula estilos): lo verifica validate-specs.mjs en cada tema.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { JSDOM } from 'jsdom';
import { renderBadge, renderButton, renderInput, renderSelect, renderStat, renderNote, renderBreadcrumb, renderTabs, renderSideNav, renderCheckbox, renderTable, renderTableHeaderCell, renderCard, renderSegmentedControl, renderTabBar, renderSectionTitle, renderProgressBar, renderProgressRing, renderAvatar, renderListRow, renderScreenHeader, renderTextarea, renderNotice, renderStepper, renderIcon, renderLogo } from '../adapters/vanilla/src/index.js';
import { PREFIX } from '../scripts/lib/specs.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const ROOT = new URL('..', import.meta.url);

async function axe(html) {
  const dom = new JSDOM(html, { runScripts: 'outside-only', pretendToBeVisual: true });
  dom.window.eval(AXE);
  const r = await dom.window.axe.run(dom.window.document, { rules: { 'color-contrast': { enabled: false } } });
  // Array.from: el resultado viene del realm de jsdom y deepStrictEqual compararía también el prototipo.
  return { dom, violations: Array.from(r.violations, (v) => `${v.id}: ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`) };
}
const frag = (inner) => `<!doctype html><html lang="es"><head><title>prueba</title></head><body><main><h1>Prueba</h1>${inner}</main></body></html>`;

test('playground: axe a página completa sin violaciones', async () => {
  execFileSync(process.execPath, ['apps/playground/build.mjs'], { cwd: ROOT, stdio: 'ignore' });
  const html = fs.readFileSync(new URL('apps/playground/dist/index.html', ROOT), 'utf8');
  const { dom, violations } = await axe(html);
  assert.deepEqual(violations, []);
  const doc = dom.window.document;
  assert.equal(doc.querySelectorAll('h1').length, 1, 'general.md: un solo H1 por pantalla');
  assert.equal(doc.querySelectorAll('main#contenido').length, 1);
  assert.equal(doc.querySelector('a[href="#contenido"]')?.textContent, 'Saltar al contenido');
});

test('[button.a11y] <button type="button"> por defecto, <a> si hay href y un enlace nunca se deshabilita', () => {
  const d = new JSDOM(frag(renderButton({}, { label: 'Guardar' }) + renderButton({ href: '/x', disabled: true }, { label: 'Ir' }))).window.document;
  assert.equal(d.querySelector('button').getAttribute('type'), 'button');
  assert.equal(d.querySelector('a').getAttribute('href'), '/x');
  assert.equal(d.querySelector('a').hasAttribute('disabled'), false);
});

test('[button.a11y] el icono es decorativo (aria-hidden) y solo-icono lleva aria-label', async () => {
  const html = renderButton({ ariaLabel: 'Cerrar' }, { label: '', icon: '<svg></svg>' });
  const d = new JSDOM(frag(html)).window.document;
  assert.ok(d.querySelector('[aria-hidden="true"] svg'));
  assert.equal(d.querySelector('button').getAttribute('aria-label'), 'Cerrar');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[badge.a11y] el punto de estado es decorativo (aria-hidden) y el texto sigue presente', async () => {
  const html = renderBadge({ tone: 'warning', dot: true }, { label: 'Por revisar' });
  const d = new JSDOM(frag(html)).window.document;
  const badge = d.querySelector(`.${PREFIX}-badge`);
  assert.equal(badge.querySelector(`.${PREFIX}-badge__indicator`).getAttribute('aria-hidden'), 'true');
  assert.equal(badge.textContent, 'Por revisar');
  assert.equal(new JSDOM(frag(renderBadge({ tone: 'info' }, { label: 'Calculando' }))).window.document.querySelector(`.${PREFIX}-badge__indicator`), null);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[input.a11y] label visible asociado, ayuda con aria-describedby y aria-invalid en error', async () => {
  const html = renderInput({ label: 'Correo', name: 'email', type: 'email', helper: 'Escribe nombre@empresa.com', invalid: true });
  const d = new JSDOM(frag(html)).window.document;
  const input = d.querySelector('input');
  assert.equal(d.querySelector(`label[for="${input.id}"]`).textContent, 'Correo');
  assert.equal(d.getElementById(input.getAttribute('aria-describedby')).textContent, 'Escribe nombre@empresa.com');
  assert.equal(input.getAttribute('aria-invalid'), 'true');
  assert.equal(input.getAttribute('autocomplete'), 'email');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[card.a11y] el título es un encabezado y la card interactiva es un único enlace', () => {
  const d = new JSDOM(frag(renderCard({ interactive: true, href: '/a' }, { title: 'Tokens', description: 'Texto' }))).window.document;
  assert.equal(d.querySelectorAll('a').length, 1);
  assert.ok(d.querySelector('a h3'));
});

test('el adaptador HTML escapa el contenido de texto', () => {
  assert.ok(!renderButton({}, { label: '<img src=x onerror=alert(1)>' }).includes('<img'));
});

test('seguridad: clases, valores de props y href no permiten inyectar HTML ni javascript:', () => {
  const html = [
    renderBadge({ class: 'x" onmouseover="alert(1)', tone: '"><img src=x onerror=alert(1)>' }, { label: 'a' }),
    renderButton({ href: 'javascript:alert(document.cookie)' }, { label: 'b' }),
    renderButton({ href: ' java\tscript:alert(1)' }, { label: 'c' }),
    renderCard({ interactive: true, href: 'JAVASCRIPT:alert(1)' }, { title: 'd' }),
    renderInput({ label: 'e', name: 'n', type: '"><script>alert(1)</script>' }),
  ].join('');
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('img, script'), null);
  assert.equal(d.querySelector('[onmouseover]'), null);
  for (const a of d.querySelectorAll('a')) assert.ok(!/^\s*j/i.test(a.getAttribute('href')), a.getAttribute('href'));
  // El prefijo sale de ds.config.json: la prueba sigue valiendo después de `npm run init -- --prefix …`.
  assert.ok(d.querySelector(`.${PREFIX}-badge`).className.includes(`${PREFIX}-badge--tone-neutral`), 'un valor fuera del contrato vuelve al default');
});

test('[card.a11y] una card interactiva no contiene controles y sin href no se presenta como interactiva', async () => {
  const html = renderCard({ interactive: true, href: '/x', headingLevel: 'h2' }, { title: 'T', footer: renderButton({}, { label: 'Abrir' }) });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('a button, a a'), null);
  assert.deepEqual((await axe(frag(html))).violations, []);
  assert.ok(!renderCard({ interactive: true }, { title: 'T' }).includes('--interactive-true'));
});

test('[input.a11y] el icono es decorativo, el foco vive en la caja y number abre el teclado decimal', async () => {
  const html = renderInput({ label: 'Buscar', name: 'q', type: 'search', size: 'sm' }, { icon: '<svg></svg>' });
  const d = new JSDOM(frag(html)).window.document;
  const field = d.querySelector(`.${PREFIX}-input__field`);
  assert.equal(field.querySelector(`.${PREFIX}-input__icon`).getAttribute('aria-hidden'), 'true');
  assert.ok(field.querySelector('input'), 'el control está dentro de la caja del campo');
  assert.equal(new JSDOM(frag(renderInput({ label: 'Monto', name: 'monto', type: 'number' }))).window.document.querySelector('input').getAttribute('inputmode'), 'decimal');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[select.a11y] select nativo con label asociado, chevron decorativo y error con aria-invalid', async () => {
  const html = renderSelect({ label: 'Plan', name: 'plan', invalid: true, helper: 'Elige un plan para calcular la factura', value: 'full' }, { options: [{ value: 'none', label: 'Elige un plan' }, { value: 'full', label: 'Full gas' }] });
  const d = new JSDOM(frag(html)).window.document;
  const sel = d.querySelector('select');
  assert.equal(d.querySelector('label').getAttribute('for'), sel.id);
  assert.equal(sel.getAttribute('aria-invalid'), 'true');
  assert.equal(d.getElementById(sel.getAttribute('aria-describedby')).textContent, 'Elige un plan para calcular la factura');
  assert.equal(d.querySelector(`.${PREFIX}-select__chevron`).getAttribute('aria-hidden'), 'true');
  assert.equal(sel.value, 'full');
  assert.equal(new JSDOM(frag(renderSelect({ label: 'X', name: 'x' }, { options: '<b>a</b>, b' }))).window.document.querySelector('option').textContent, '<b>a</b>', 'las opciones se escapan');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[stat.a11y] la etiqueta precede a la cifra, se escribe en sentence case y el contenido se escapa', async () => {
  const html = renderStat({ trend: 'negative' }, { label: 'Con déficit', value: '− 3', total: '/ 18', caption: '<b>x</b>' });
  const d = new JSDOM(frag(html)).window.document;
  const [label, value] = d.querySelectorAll('p');
  assert.equal(label.textContent, 'Con déficit');
  assert.ok(label.compareDocumentPosition(value) & 4, 'la etiqueta va antes que la cifra');
  assert.equal(value.querySelector(`.${PREFIX}-stat__total`).textContent, '/ 18');
  assert.equal(d.querySelector(`.${PREFIX}-stat__caption`).textContent, '<b>x</b>');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[card.a11y] un panel admite contenido libre y una card interactiva no lo pinta', () => {
  const panel = new JSDOM(frag(renderCard({ size: 'sm', padding: 'comfortable', headingLevel: 'h2' }, { title: 'Fechas', body: '<p id="b">Contenido</p>' }))).window.document;
  assert.ok(panel.querySelector('h2 + #b'));
  const link = new JSDOM(frag(renderCard({ interactive: true, href: '/x' }, { title: 'Ir', body: '<button>no</button>' }))).window.document;
  assert.equal(link.querySelector('button'), null);
});

test('[note.a11y] es texto no interactivo, se escapa y solo se anuncia con live', async () => {
  const html = renderNote({}, { text: 'Crear requiere <b>aprobación</b>' });
  const d = new JSDOM(frag(html)).window.document;
  const p = d.querySelector(`.${PREFIX}-note`);
  assert.equal(p.tagName, 'P');
  assert.equal(p.textContent, 'Crear requiere <b>aprobación</b>');
  assert.equal(p.getAttribute('role'), null);
  assert.equal(new JSDOM(frag(renderNote({ live: true }, { text: 'Actualizado' }))).window.document.querySelector('p').getAttribute('role'), 'status');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[breadcrumb.a11y] nav con lista ordenada, enlaces a los niveles anteriores y aria-current en el actual', async () => {
  const html = renderBreadcrumb({}, { items: [{ label: 'Finanzas', href: '/finanzas' }, { label: 'Facturas', href: 'javascript:alert(1)' }, { label: 'Detalle' }] });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('nav').getAttribute('aria-label'), 'Ruta');
  const items = d.querySelectorAll('nav > ol > li');
  assert.equal(items.length, 3);
  assert.equal(d.querySelectorAll('a').length, 2, 'el nivel actual no es un enlace');
  assert.ok(!d.querySelectorAll('a')[1].getAttribute('href').startsWith('javascript:'), 'href seguro');
  assert.equal(items[2].querySelector('[aria-current="page"]').textContent, 'Detalle');
  assert.ok([...d.querySelectorAll(`.${PREFIX}-breadcrumb__separator`)].every((s) => s.getAttribute('aria-hidden') === 'true'));
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[tabs.a11y] navegación con enlaces, una sola vista actual con aria-current y sin roles de tablist', async () => {
  const html = renderTabs({ ariaLabel: 'Secciones de Finanzas' }, { items: [{ label: 'Resumen', href: '/f', current: true }, { label: 'Bonos', href: 'javascript:alert(1)' }] });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('nav').getAttribute('aria-label'), 'Secciones de Finanzas');
  const links = d.querySelectorAll('nav a');
  assert.equal(links.length, 2);
  assert.equal(d.querySelectorAll('[aria-current="page"]').length, 1);
  assert.equal(links[0].getAttribute('aria-current'), 'page');
  assert.equal(d.querySelector('[role="tab"], [role="tablist"]'), null, 'no es un tablist');
  assert.ok(!links[1].getAttribute('href').startsWith('javascript:'), 'href seguro');
  assert.ok(links[0].className.includes(`${PREFIX}-tab--current-true`));
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[sidenav.a11y] nav principal con enlaces, una sola sección actual y marca visible', async () => {
  const html = renderSideNav({}, { brand: 'Mi <b>empresa</b>', items: [{ label: 'Resumen', href: '/r' }, { label: 'Finanzas', href: '/f', current: true }, { label: 'Malo', href: 'javascript:alert(1)' }] });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('nav').getAttribute('aria-label'), 'Principal');
  assert.equal(d.querySelector(`.${PREFIX}-side-nav__brand`).textContent, 'Mi <b>empresa</b>', 'la marca se escapa');
  assert.equal(d.querySelectorAll('[aria-current="page"]').length, 1);
  assert.equal(d.querySelector('[aria-current="page"]').textContent, 'Finanzas');
  assert.ok(!d.querySelectorAll('nav a')[2].getAttribute('href').startsWith('javascript:'), 'href seguro');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[checkbox.a11y] input nativo dentro de su label, caja decorativa y nombre accesible aunque la etiqueta se oculte', async () => {
  const html = renderCheckbox({ checked: true }, { label: 'Paga la primera cuota al día' });
  const d = new JSDOM(frag(html)).window.document;
  const input = d.querySelector('label > span > input[type="checkbox"]');
  assert.ok(input && input.checked, 'input nativo marcado dentro de la etiqueta');
  assert.equal(d.querySelector(`.${PREFIX}-checkbox__mark`).getAttribute('aria-hidden'), 'true');
  const hidden = new JSDOM(frag(renderCheckbox({ hideLabel: true, indeterminate: true }, { label: 'Seleccionar todas' }))).window.document;
  assert.equal(hidden.querySelector('label').textContent, 'Seleccionar todas', 'la etiqueta oculta sigue siendo el nombre');
  assert.equal(hidden.querySelector('input').getAttribute('data-indeterminate'), 'true');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[table.a11y] tabla nativa con nombre, th con scope y aria-sort con botón solo en las ordenables', async () => {
  const html = renderTable({ label: 'Facturas por cliente' }, { columns: [{ label: 'Cliente' }, { label: 'Líquido', align: 'end', sort: 'descending' }], rows: [['[Cliente A]', '$ 1.000'], ['<b>B</b>', '$ 2.000']] });
  const d = new JSDOM(frag(html)).window.document;
  const t = d.querySelector('table');
  assert.equal(t.getAttribute('aria-label'), 'Facturas por cliente');
  const ths = t.querySelectorAll('thead th[scope="col"]');
  assert.equal(ths.length, 2);
  assert.equal(ths[0].getAttribute('aria-sort'), null);
  assert.equal(ths[0].querySelector('button'), null, 'una columna no ordenable no tiene botón');
  assert.equal(ths[1].getAttribute('aria-sort'), 'descending');
  assert.equal(ths[1].querySelector('button').getAttribute('type'), 'button');
  assert.equal(t.querySelectorAll('tbody tr').length, 2);
  assert.equal(t.querySelectorAll('tbody td')[2].textContent, '<b>B</b>', 'las celdas se escapan');
  assert.ok(t.querySelectorAll('tbody td')[1].className.includes(`${PREFIX}-table-cell--align-end`), 'la alineación de la columna llega a la celda');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[input.a11y] dos campos con el mismo name no comparten id', () => {
  const d = new JSDOM(frag(renderInput({ label: 'A', name: 'email' }) + renderInput({ label: 'B', name: 'email' }))).window.document;
  const ids = [...d.querySelectorAll('input')].map((i) => i.id);
  assert.notEqual(ids[0], ids[1]);
});

test('[segmentedcontrol.a11y] grupo con nombre, botones con aria-pressed y una sola opción elegida', async () => {
  const html = renderSegmentedControl({ ariaLabel: 'Periodo' }, { items: [{ label: 'Hoy <b>', value: 'hoy', selected: true }, { label: 'Semana', value: 'semana' }] });
  const d = new JSDOM(frag(html)).window.document;
  const group = d.querySelector('[role="group"]');
  assert.equal(group.getAttribute('aria-label'), 'Periodo');
  const b = group.querySelectorAll('button[type="button"]');
  assert.deepEqual([...b].map((x) => x.getAttribute('aria-pressed')), ['true', 'false']);
  assert.equal(b[0].textContent, 'Hoy <b>', 'el texto se escapa');
  assert.ok(b[0].className.includes(`${PREFIX}-segment-option--selected-true`));
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[tabbar.a11y] nav con enlaces, una sección actual, icono decorativo y texto visible', async () => {
  const html = renderTabBar({}, { items: [{ label: 'Inicio', href: '/', icon: '<svg></svg>', current: true }, { label: 'Malo', href: 'javascript:alert(1)' }] });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('nav').getAttribute('aria-label'), 'Principal');
  assert.equal(d.querySelectorAll('[aria-current="page"]').length, 1);
  assert.ok(d.querySelector('[aria-current="page"] [aria-hidden="true"] svg'));
  assert.equal(d.querySelector('[aria-current="page"]').textContent, 'Inicio');
  assert.equal(d.querySelector('[role="tab"], [role="tablist"]'), null);
  assert.ok(!d.querySelectorAll('nav a')[1].getAttribute('href').startsWith('javascript:'), 'href seguro');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[sectiontitle.a11y] encabezado real y enlace cuyo nombre empieza por el texto visible e incluye el título', async () => {
  const html = renderSectionTitle({ actionLabel: 'Ver todo', actionHref: '/r' }, { title: 'Resumen' }) + renderSectionTitle({ level: 'h3', actionLabel: 'Ver todo' }, { title: 'Tareas' });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('h2').textContent, 'Resumen');
  assert.equal(d.querySelector('h3').textContent, 'Tareas');
  assert.equal(d.querySelectorAll('a').length, 1, 'sin destino no hay enlace');
  assert.equal(d.querySelector('a').getAttribute('aria-label'), 'Ver todo: Resumen');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[progressbar.a11y] imagen con nombre, dato visible y relleno entre 0 y 100 %', async () => {
  const bar = (value, max) => renderProgressBar({ value, max, label: 'Puesto 12 de 340' }, { startText: 'Puesto 12', endText: 'de 340' });
  const html = bar('328', '340');
  const d = new JSDOM(frag(html)).window.document;
  const img = d.querySelector('[role="img"]');
  assert.equal(img.getAttribute('aria-label'), 'Puesto 12 de 340');
  assert.equal(d.querySelector('[role="progressbar"]'), null);
  assert.equal(img.firstElementChild.getAttribute('style'), 'width: 96.47%');
  for (const t of ['Puesto 12', 'de 340']) assert.ok(d.body.textContent.includes(t));
  assert.equal(d.querySelectorAll('span[aria-hidden]').length, 0, 'el texto no se oculta');
  for (const [v, m, w] of [['-5', '100', 0], ['500', '100', 100], ['abc', '100', 0], ['5', '0', 0], ['45', undefined, 45]]) assert.ok(bar(v, m).includes(`width: ${w}%"`), `${v}/${m}`);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[progressring.a11y] imagen con nombre, valor visible y arco proporcional (sin arco en 0)', async () => {
  const ring = (value) => renderProgressRing({ value, label: 'Puesto 12 de 340' }, { valueText: '12°' });
  const html = ring('45');
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('svg[role="img"]').getAttribute('aria-label'), 'Puesto 12 de 340');
  assert.equal(d.querySelector('span').textContent, '12°');
  assert.equal(d.querySelectorAll('circle')[1].getAttribute('stroke-dashoffset'), '55');
  assert.equal(new JSDOM(frag(ring('0'))).window.document.querySelectorAll('circle').length, 1);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[icon.a11y] decorativo se oculta; con nombre es imagen; un nombre desconocido no dibuja', async () => {
  const dec = new JSDOM(frag(renderIcon({ name: 'home' }))).window.document;
  assert.equal(dec.querySelector('span').getAttribute('aria-hidden'), 'true');
  assert.equal(dec.querySelector('svg').getAttribute('focusable'), 'false');
  assert.ok(dec.querySelector('path').getAttribute('d'));
  const html = renderIcon({ name: 'warning', label: 'Advertencia' });
  const img = new JSDOM(frag(html)).window.document.querySelector('[role="img"]');
  assert.equal(img.getAttribute('aria-label'), 'Advertencia');
  assert.equal(img.getAttribute('aria-hidden'), null);
  for (const name of ['nada', 'constructor', '__proto__', '"><script>']) {
    const bad = new JSDOM(frag(renderIcon({ name }))).window.document;
    assert.equal(bad.querySelector('path, script'), null);
  }
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[avatar.a11y] el nombre accesible es la persona; decorativo se oculta', async () => {
  const html = renderAvatar({ name: 'Juan Soto' }, { initials: 'JS' });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('[role="img"]').getAttribute('aria-label'), 'Juan Soto');
  const dec = new JSDOM(frag(renderAvatar({ name: 'Juan Soto', decorative: true }, { initials: 'JS' }))).window.document;
  assert.equal(dec.querySelector('[role="img"]'), null);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[listrow.a11y] un solo enlace con href seguro y flecha decorativa; sin href no es enlace', async () => {
  const html = renderListRow({ href: '/l' }, { label: 'Licencia', value: 'Vigente' });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelectorAll('a').length, 1);
  assert.equal(d.querySelector('a').textContent.trim(), 'Licencia Vigente');
  assert.ok(d.querySelector('a [aria-hidden="true"] svg'));
  assert.equal(new JSDOM(frag(renderListRow({}, { label: 'Saldo', value: '$1' }))).window.document.querySelector('a, svg'), null);
  assert.ok(!renderListRow({ href: 'javascript:alert(1)' }, { label: 'x' }).includes('javascript:'));
  assert.ok(!renderListRow({}, { label: '<img src=x>' }).includes('<img'));
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[screenheader.a11y] h1 único y volver con nombre accesible', async () => {
  const html = renderScreenHeader({ backHref: '/' }, { title: 'Notificaciones' });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelectorAll('header h1').length, 1);
  assert.equal(d.querySelector('a').getAttribute('aria-label'), 'Volver');
  assert.ok(d.querySelector('a [aria-hidden="true"] svg'));
  assert.equal(new JSDOM(frag(renderScreenHeader({}, { title: 'x' }))).window.document.querySelector('a'), null);
  assert.ok(!renderScreenHeader({ backHref: 'javascript:alert(1)' }, { title: 'x' }).includes('javascript:'));
});

test('[textarea.a11y] label, ayuda y contador asociados, error y escape', async () => {
  const html = renderTextarea({ label: 'Comentarios', name: 'c', helper: 'Cuéntanos', invalid: true, maxlength: '200', value: '</textarea><img src=x>' }, { counter: '0/200' });
  const d = new JSDOM(frag(html)).window.document;
  const t = d.querySelector('textarea');
  assert.equal(d.querySelector('label').getAttribute('for'), t.id);
  assert.deepEqual(t.getAttribute('aria-describedby').split(' ').map((i) => d.getElementById(i).textContent), ['Cuéntanos', '0/200']);
  assert.equal(t.getAttribute('aria-invalid'), 'true');
  assert.equal(d.querySelector('img, [aria-live]'), null);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[notice.a11y] información fija: sin alerta ni encabezado, texto escapado', async () => {
  const html = renderNotice({}, { title: 'Ingresos', body: '<img src=x>' });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('[role="alert"], img, main h2, main h3'), null);
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[stepper.a11y] lista con nombre, un paso en curso y el estado en texto', async () => {
  const html = renderStepper({ current: '2', ariaLabel: 'Solicitud' }, { items: ['Uno', 'Dos', 'Tres'] });
  const d = new JSDOM(frag(html)).window.document;
  assert.equal(d.querySelector('ol').getAttribute('aria-label'), 'Solicitud');
  assert.equal(d.querySelectorAll('[aria-current="step"]').length, 1);
  assert.deepEqual([...d.querySelectorAll('ol > li')].map((l) => l.textContent), ['UnoCompletado', 'DosEn curso', 'TresPendiente']);
  assert.equal(d.querySelectorAll('li > [aria-hidden="true"]').length, 3);
  assert.equal(d.querySelector('ol a, ol button'), null);
  assert.ok(!renderStepper({ current: '9' }, { items: ['a', 'b'] }).includes('aria-current'), 'pasado el final: todo hecho');
  assert.deepEqual((await axe(frag(html))).violations, []);
});

test('[card.a11y] [input.a11y] [badge.a11y] card seleccionada, contraseña y tono de marca', async () => {
  const card = renderCard({ interactive: true, href: '/s', selected: true }, { title: 'Semana' });
  assert.equal(new JSDOM(frag(card)).window.document.querySelector('a').getAttribute('aria-current'), 'true');
  assert.ok(!renderCard({ interactive: true, href: '/s' }, { title: 'x' }).includes('aria-current'));
  const pass = new JSDOM(frag(renderInput({ label: 'Contraseña', name: 'p', type: 'password' }))).window.document.querySelector('input');
  assert.equal(pass.type, 'password');
  assert.equal(pass.getAttribute('autocomplete'), 'current-password');
  assert.ok(renderBadge({ tone: 'brand' }, { label: 'Nuevo' }).includes(`${PREFIX}-badge--tone-brand`));
});

test('[logo.a11y] texto alternativo, imagen data: sin código y nunca un encabezado', () => {
  const d = new JSDOM(frag(renderLogo())).window.document;
  const img = d.querySelector('img');
  assert.equal(img.getAttribute('alt'), 'Marca');
  assert.match(img.getAttribute('src'), /^data:image\/svg\+xml,/);
  assert.equal(d.querySelector('span h1, span h2, h1 img'), null);
  assert.equal(new JSDOM(frag(renderLogo({ label: 'A"><b>' }))).window.document.querySelector('img').getAttribute('alt'), 'A"><b>');
});
