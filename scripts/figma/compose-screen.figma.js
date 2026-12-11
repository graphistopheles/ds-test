// Copia documentada de una pantalla de producto armada con el sistema (skill ds-figma-intake, F6; ADR-0007).
// No es un motor determinístico: compone instancias de los component sets generados y revincula lo demás a las
// variables y text styles locales. La pantalla original queda intacta como referencia. Idempotente por pantalla.
// Las tablas de equivalencia (MAP, HEX, TYPO, NUM) salen de la bitácora del intake (specs/intake/<archivo>.intake.md); las de este archivo son un ejemplo.
//   args: { frame: '1:118', page: 'Pantallas · sistema', pending: ['…'] }
await figma.loadAllPagesAsync();
const W = [];
const stats = { Stat: 0, Badge: 0, Note: 0, Button: 0, Input: 0, Select: 0, Breadcrumb: 0, Tab: 0, SideNavItem: 0, Checkbox: 0, TableHeaderCell: 0, TableCell: 0, paints: 0, texts: 0, numbers: 0, unbound: 0 };
const compPage = figma.root.children.find((p) => p.name === 'Componentes');
const sets = Object.fromEntries(compPage.findAll((n) => n.type === 'COMPONENT_SET').map((s) => [s.name, s]));
const SPEC = { Stat: 'stat', Badge: 'badge', Note: 'note', Button: 'button', Input: 'input', Select: 'select', Breadcrumb: 'breadcrumb', Tab: 'tab', SideNavItem: 'sidenavitem', Checkbox: 'checkbox', TableHeaderCell: 'tableheadercell', TableCell: 'tablecell' };
const vars = {};
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
  if (c.name !== 'Semantic') continue;
  const local = new Map((await figma.variables.getLocalVariablesAsync()).map((v) => [v.id, v]));
  for (const id of c.variableIds) { const v = local.get(id); if (v) vars[v.name] = v; }
}
const styles = Object.fromEntries((await figma.getLocalTextStylesAsync()).map((s) => [s.name, s]));
for (const s of Object.values(styles)) await figma.loadFontAsync(s.fontName);

// ---------- página destino (idempotente: la copia previa de esta pantalla se reemplaza) ----------
let page = figma.root.children.find((p) => p.name === args.page);
if (!page) { page = figma.createPage(); page.name = args.page; }
await page.loadAsync();
for (const n of page.children.filter((n) => n.getPluginData('dsCopyOf') === args.frame || n.getPluginData('dsDocOf') === args.frame)) n.remove();
const src = await figma.getNodeByIdAsync(args.frame);
const copy = src.clone();
page.appendChild(copy);
copy.x = src.x; copy.y = src.y;
copy.name = src.name + ' · sistema';
copy.setPluginData('dsCopyOf', args.frame);

// ---------- utilidades ----------
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const solidHex = (paints) => { const p = (Array.isArray(paints) ? paints : []).find((x) => x.visible !== false && x.type === 'SOLID'); return p ? hex(p.color) : null; };
const texts = (n) => (n.findAll ? n.findAll((x) => x.type === 'TEXT') : []);
const sentence = (s) => { const t = s.trim().toLocaleLowerCase('es'); const i = t.search(/\p{L}/u); return i < 0 ? t : t.slice(0, i) + t[i].toLocaleUpperCase('es') + t.slice(i + 1); };
const key = (set, base) => Object.keys(set.componentPropertyDefinitions).find((k) => k.split('#')[0] === base);
const make = (name, variant, text = {}, bool = {}) => {
  const set = sets[name];
  const want = Object.entries(variant).map(([k, v]) => `${k}=${v}`);
  const comp = set.children.find((c) => want.every((w) => c.name.split(', ').includes(w))) || set.defaultVariant;
  const inst = comp.createInstance();
  const p = {};
  for (const [k, v] of Object.entries(text)) { const kk = key(set, k); if (kk && v != null) p[kk] = String(v); }
  for (const [k, v] of Object.entries(bool)) { const kk = key(set, k); if (kk) p[kk] = v; }
  if (Object.keys(p).length) inst.setProperties(p);
  inst.setPluginData('dsContract', `specs/components/${SPEC[name]}.spec.json`);
  stats[name]++;
  return inst;
};
const swap = (node, inst, fill = false) => {
  const parent = node.parent;
  parent.insertChild(parent.children.indexOf(node), inst);
  // El ancho lo decide la pantalla, no el componente: se conserva el del elemento original.
  if (parent.layoutMode && parent.layoutMode !== 'NONE') {
    if (node.layoutSizingHorizontal === 'FILL') inst.layoutSizingHorizontal = 'FILL';
    else if (fill || node.layoutSizingHorizontal === 'FIXED') { inst.layoutSizingHorizontal = 'FIXED'; inst.resize(node.width, inst.height); }
    if (node.layoutGrow) inst.layoutGrow = node.layoutGrow;
  } else {
    inst.x = node.x; inst.y = node.y;
    if (fill || inst.width > node.width) inst.resize(node.width, inst.height);
  }
  inst.name = node.name;
  node.remove();
};

// ---------- 1. componentes ----------
// KPI → Stat
for (const n of copy.findAll((x) => x.name === 'div.card' && x.findOne((c) => c.name === 'div.lbl') && x.findOne((c) => c.name === 'div.num'))) {
  const lbl = texts(n.findOne((c) => c.name === 'div.lbl'))[0];
  const num = texts(n.findOne((c) => c.name === 'div.num'));
  const cap = n.findOne((c) => c.name === 'div.muted');
  const stroke = solidHex(n.strokes);
  const color = num[0] ? solidHex(num[0].fills) : null;
  const inst = make('Stat',
    { size: num[0] && num[0].fontSize >= 24 ? 'lg' : 'md', highlight: stroke === '#4F46E5' ? 'brand' : stroke === '#F59E0B' ? 'warning' : 'none', trend: color === '#166534' ? 'positive' : color === '#9B1C1C' ? 'negative' : 'neutral' },
    { label: lbl ? sentence(lbl.characters) : '', figure: num[0] ? num[0].characters : '', total: num[1] ? num[1].characters : '', caption: cap ? texts(cap).map((t) => t.characters).join(' ') : '' },
    { 'show-total': num.length > 1, 'show-caption': Boolean(cap) });
  swap(n, inst, true);
}
// Chips → Badge (estado o metadato) o Note (frase)
const TONE = { '#22A559': 'success', '#F59E0B': 'warning', '#3B82F6': 'info', '#8B5CF6': 'info', '#9CA3AF': 'neutral', '#E04848': 'error' };
for (const n of copy.findAll((x) => x.name === 'span.chip')) {
  if (solidHex(n.fills) === '#4F46E5' || solidHex(n.strokes) === '#4F46E5') { W.push(`leyenda pendiente (sin componente): ${n.id}`); continue; }
  const dot = n.findOne((c) => c.name === 'dot');
  const t = texts(n)[0];
  if (!t) continue;
  if (!dot && t.fontName.style === 'Regular') { swap(n, make('Note', {}, { text: t.characters })); continue; }
  swap(n, make('Badge', { tone: dot ? TONE[solidHex(dot.fills)] || 'neutral' : 'neutral', emphasis: 'subtle', category: 'none' }, { label: t.characters }, { 'show-indicator': Boolean(dot) }));
}
// Botones
for (const n of copy.findAll((x) => /^(button|a)\.btn$/.test(x.name))) {
  const t = texts(n)[0];
  const fill = solidHex(n.fills);
  swap(n, make('Button', { variant: fill === '#4F46E5' ? 'primary' : fill === '#C42B2B' ? 'destructive' : 'outline', size: 'sm', state: 'default' }, { label: t ? t.characters : '' }, { 'show-icon': false }));
}
// Campos con etiqueta → Input / Select
for (const n of copy.findAll((x) => x.name === 'label.field')) {
  const label = texts(n)[0];
  const inp = n.findOne((c) => c.name === 'input.input');
  const sel = n.findOne((c) => c.name === 'select.input');
  if (inp) {
    const ph = texts(inp)[0];
    swap(n, make('Input', { size: 'sm', invalid: 'false', state: 'default' }, { label: label ? label.characters : '', placeholder: ph ? ph.characters : '' }, { 'show-icon': Boolean(inp.findOne((c) => c.name === 'icon/search')), 'show-helper': false })); // el glifo del sistema es una lupa: en fechas no se muestra
  } else if (sel) {
    const v = texts(sel)[0];
    swap(n, make('Select', { size: 'sm', invalid: 'false', state: 'default' }, { label: label ? label.characters : '', value: v ? v.characters : '' }, { 'show-helper': false }));
  } else W.push(`campo sin control conocido (textarea): ${n.id}`);
}
// Breadcrumb
for (const n of copy.findAll((x) => x.name === 'div.crumb')) {
  const parts = (texts(n)[0]?.characters ?? '').split('/').map((s) => sentence(s));
  swap(n, make('Breadcrumb', { state: 'default' }, { link: parts[0] ?? '', current: parts[parts.length - 1] ?? '' }));
}
// Nav lateral: cada a.nav es una instancia de SideNavItem dentro de la navegación existente (12 secciones)
for (const n of copy.findAll((x) => x.name === 'a.nav')) {
  const t = texts(n)[0];
  swap(n, make('SideNavItem', { current: solidHex(n.fills) === '#EEF0FF' ? 'true' : 'false', state: 'default' }, { label: t ? t.characters : '' }), true);
}
// Checkbox: con texto (label.chk) o de selección de fila (etiqueta oculta)
for (const n of copy.findAll((x) => x.name === 'label.chk')) {
  const box = n.findOne((c) => c.name === 'checkbox');
  const t = texts(n)[0];
  swap(n, make('Checkbox', { indeterminate: 'false', hideLabel: 'false', state: box && solidHex(box.fills) === '#4F46E5' ? 'checked' : 'default' }, { text: t ? t.characters : '' }));
}
for (const n of copy.findAll((x) => x.name === 'checkbox')) {
  swap(n, make('Checkbox', { indeterminate: 'false', hideLabel: 'true', state: solidHex(n.fills) === '#4F46E5' ? 'checked' : 'default' }, { text: 'Seleccionar fila' }));
}
// Tablas: cabeceras → TableHeaderCell; celdas de solo texto → TableCell (las que llevan Badge o botones quedan como frame)
for (const n of copy.findAll((x) => /^th(\.r)?$/.test(x.name))) {
  if (n.findOne((c) => c.type === 'INSTANCE')) continue;
  const raw = texts(n).map((t) => t.characters).join(' ').trim();
  const sort = /↓/.test(raw) ? 'descending' : /↑/.test(raw) ? 'ascending' : /⇅/.test(raw) ? 'none' : 'off';
  swap(n, make('TableHeaderCell', { align: n.name === 'th.r' ? 'end' : 'start', sort, state: 'default' }, { label: raw.replace(/[⇅↓↑]/g, '').trim() }, { 'show-indicator': sort !== 'off' }), true);
}
for (const n of copy.findAll((x) => /^td(\.r|\.num)?$/.test(x.name))) {
  if (n.findOne((c) => c.type === 'INSTANCE') || texts(n).length !== 1) continue;
  swap(n, make('TableCell', { align: n.name === 'td.r' ? 'end' : 'start' }, { content: texts(n)[0].characters }), true);
}
// Tabs: cada a.tab es una instancia de Tab dentro de la navegación existente
for (const n of copy.findAll((x) => x.name === 'a.tab')) {
  const t = texts(n)[0];
  swap(n, make('Tab', { current: solidHex(n.strokes) === '#4F46E5' ? 'true' : 'false', state: 'default' }, { label: t ? t.characters : '' }));
}

// ---------- 2. revinculado de lo que no es componente ----------
const MAP = {
  text: { 'color/text/primary': 'color/text/primary', 'color/text/secondary': 'color/text/secondary', 'color/text/muted': 'color/text/tertiary', 'color/text/on-accent': 'color/text/on-brand', 'color/accent/default': 'color/text/brand', 'color/accent/hover': 'color/text/brand', 'color/status/success/text': 'color/text/success', 'color/status/error/text': 'color/text/error', 'color/status/pending/text': 'color/text/warning', 'color/status/info/text': 'color/text/info', 'color/status/progress/text': 'color/text/info', 'color/status/draft/text': 'color/text/secondary' },
  fill: { 'color/bg/surface': 'color/bg/surface-subtle', 'color/bg/page': 'color/bg/canvas', 'color/bg/hover': 'color/bg/surface-secondary', 'color/accent/default': 'color/bg/fill-primary', 'color/accent/hover': 'color/bg/fill-primary-hover', 'color/accent/subtle': 'color/bg/brand-subtle', 'color/border/default': 'color/border/subtle', 'color/status/success/bg': 'color/bg/success', 'color/status/error/solid': 'color/bg/error-solid', 'color/status/pending/bg': 'color/bg/warning', 'color/status/info/bg': 'color/bg/info', 'color/status/progress/bg': 'color/bg/info', 'color/status/draft/bg': 'color/bg/fill-muted', 'color/status/success/dot': 'color/icon/success', 'color/status/error/dot': 'color/icon/error', 'color/status/pending/dot': 'color/icon/warning', 'color/status/info/dot': 'color/icon/info', 'color/status/progress/dot': 'color/icon/info', 'color/status/draft/dot': 'color/icon/default', 'color/text/primary': 'color/text/primary', 'color/text/on-accent': 'color/icon/on-brand' },
  stroke: { 'color/border/default': 'color/border/subtle', 'color/border/input': 'color/border/field', 'color/accent/default': 'color/border/brand', 'color/icon/secondary': 'color/icon/default', 'color/text/on-accent': 'color/icon/on-brand', 'color/status/success/text': 'color/icon/success', 'color/status/pending/dot': 'color/border/warning', 'color/status/success/border': 'color/border/success', 'color/status/pending/border': 'color/border/warning', 'color/status/info/border': 'color/border/info', 'color/status/progress/border': 'color/border/info', 'color/status/draft/border': 'color/border/subtle' },
};
// Valores sin variable en el original: se resuelven por hex con el mismo criterio del inventario
const HEX = {
  text: { '#111827': 'color/text/primary', '#5B6472': 'color/text/secondary', '#8B93A1': 'color/text/tertiary', '#FFFFFF': 'color/text/on-brand', '#4F46E5': 'color/text/brand', '#4338CA': 'color/text/brand', '#166534': 'color/text/success', '#9B1C1C': 'color/text/error', '#92400E': 'color/text/warning', '#4B5563': 'color/text/secondary' },
  fill: { '#FFFFFF': 'color/bg/surface-subtle', '#FAFAFB': 'color/bg/canvas', '#F5F6F8': 'color/bg/surface-secondary', '#F1F2F4': 'color/bg/fill-muted', '#E6E8EC': 'color/border/subtle', '#4F46E5': 'color/bg/fill-primary', '#EEF0FF': 'color/bg/brand-subtle', '#22A559': 'color/icon/success', '#F59E0B': 'color/icon/warning', '#E04848': 'color/icon/error', '#3B82F6': 'color/icon/info', '#9CA3AF': 'color/icon/default' },
  stroke: { '#E6E8EC': 'color/border/subtle', '#D3D7DE': 'color/border/field', '#5B6472': 'color/icon/default', '#4F46E5': 'color/border/brand', '#FFFFFF': 'color/icon/on-brand', '#166534': 'color/icon/success', '#F59E0B': 'color/border/warning' },
};
const NUM = { 'radius/control': 'radius/interactive', 'radius/tag': 'radius/tag', 'radius/card': 'radius/surface', 'radius/modal': 'radius/surface', 'radius/xs': 'radius/control', 'space/1': 'space/inset/xs', 'space/2': 'space/inset/sm', 'space/3': 'space/inset/compact', 'space/4': 'space/inset/md', 'space/5': 'space/inset/comfortable' };
const remoteName = {};
const nameOf = async (alias) => { if (!alias) return null; if (!(alias.id in remoteName)) remoteName[alias.id] = (await figma.variables.getVariableByIdAsync(alias.id))?.name ?? null; return remoteName[alias.id]; };
const rebindPaints = async (node, prop, kind) => {
  const list = node[prop];
  if (!Array.isArray(list) || !list.length) return;
  const out = [];
  for (const p of list) {
    if (p.type !== 'SOLID' || p.visible === false) { out.push(p); continue; }
    const target = MAP[kind][await nameOf(p.boundVariables && p.boundVariables.color)] || HEX[kind][hex(p.color)];
    if (target && vars[target]) { out.push(figma.variables.setBoundVariableForPaint(p, 'color', vars[target])); stats.paints++; }
    else { out.push(p); stats.unbound++; if (stats.unbound <= 15) W.push(`sin token (${kind} ${hex(p.color)}${p.opacity < 1 ? ' @' + Math.round(p.opacity * 100) + '%' : ''}): ${node.name} ${node.id}`); }
  }
  node[prop] = out;
};
const TYPO = { '14|Regular': 'Body/Body 4', '14|Medium': 'Label/Label 2', '14|Semi Bold': 'Label/Label 2', '13|Regular': 'Body/Body 4', '13|Medium': 'Label/Label 3', '12|Regular': 'Body/Body 5', '12|Medium': 'Label/Label 3', '16|Medium': 'Label/Label 1', '16|Semi Bold': 'Label/Label 1', '20|Semi Bold': 'Heading/H5', '24|Semi Bold': 'Heading/H4', '30|Semi Bold': 'Heading/H3' };
const inInstance = (n) => { for (let p = n.parent; p && p !== copy; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
for (const n of copy.findAll(() => true)) {
  if (n.type === 'INSTANCE' || inInstance(n)) continue;
  if (n.type === 'TEXT') {
    if (n.fontSize !== figma.mixed && n.fontName !== figma.mixed) {
      const caps = n.fontSize === 12 && n.fontName.style === 'Medium' && n.letterSpacing && n.letterSpacing.value > 3;
      const st = styles[caps ? 'Overline/Overline 1' : TYPO[`${n.fontSize}|${n.fontName.style}`]];
      if (st) { await n.setTextStyleIdAsync(st.id); stats.texts++; } else W.push(`texto sin estilo ${n.fontSize}/${n.fontName.style}: ${n.id}`);
    }
    await rebindPaints(n, 'fills', 'text');
    continue;
  }
  if ('fills' in n) await rebindPaints(n, 'fills', 'fill');
  if ('strokes' in n) await rebindPaints(n, 'strokes', 'stroke');
  const bv = n.boundVariables || {};
  for (const prop of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) {
    const target = NUM[await nameOf(bv[prop])];
    if (target && vars[target]) { n.setBoundVariable(prop, vars[target]); stats.numbers++; }
  }
}

// ---------- 3. documentación ----------
const used = Object.entries(stats).filter(([k, v]) => SPEC[k] && v).map(([k, v]) => `${k} ×${v} · specs/components/${SPEC[k]}.spec.json`);
for (const inst of copy.findAll((x) => x.type === 'INSTANCE' && x.getPluginData('dsContract'))) {
  try { inst.annotations = [{ label: `Contrato: ${inst.getPluginData('dsContract')}` }]; } catch (e) { /* sin API de anotaciones */ }
}
copy.setPluginData('dsDoc', JSON.stringify({ src: args.frame, used, stats }));

// Panel de documentación a la derecha de la copia, con variables y text styles del sistema
const doc = figma.createFrame();
page.appendChild(doc);
doc.name = 'Documentación · ' + src.name;
doc.setPluginData('dsDocOf', args.frame);
doc.layoutMode = 'VERTICAL'; doc.primaryAxisSizingMode = 'AUTO'; doc.counterAxisSizingMode = 'FIXED';
doc.resize(420, 100);
doc.x = copy.x + copy.width + 80; doc.y = copy.y;
const bindNum = (prop, name) => { if (vars[name]) doc.setBoundVariable(prop, vars[name]); };
['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'].forEach((p) => bindNum(p, 'space/inset/lg'));
bindNum('itemSpacing', 'space/stack/sm');
['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach((p) => bindNum(p, 'radius/surface'));
doc.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', vars['color/bg/surface-secondary'])];
doc.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', vars['color/border/subtle'])];
doc.strokeWeight = 1;
const line = async (txt, style, color = 'color/text/secondary') => {
  const t = figma.createText();
  doc.appendChild(t);
  await t.setTextStyleIdAsync(styles[style].id);
  t.characters = txt;
  t.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', vars[color])];
  t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT';
};
await line('Documentación', 'Overline/Overline 1');
await line(src.name, 'Heading/H5', 'color/text/primary');
await line(`Copia armada con el sistema desde los contratos. Original intacto: Page 1 › ${src.name} (${src.id}).`, 'Body/Body 5');
await line('Componentes del sistema', 'Label/Label 2', 'color/text/primary');
for (const u of used.length ? used : ['Ninguno']) await line('• ' + u, 'Body/Body 5');
await line('Revinculado a variables y estilos locales', 'Label/Label 2', 'color/text/primary');
await line(`${stats.paints} colores · ${stats.texts} textos · ${stats.numbers} radios y paddings · ${stats.unbound} valores sin token`, 'Body/Body 5');
await line('Pendiente (todavía no es componente: solo variables)', 'Label/Label 2', 'color/text/primary');
for (const p of args.pending || []) await line('• ' + p, 'Body/Body 5');
if (W.length) { await line('Avisos', 'Label/Label 2', 'color/text/warning'); for (const w of W.slice(0, 12)) await line('• ' + w, 'Body/Body 5'); }
await line('Bitácora: specs/intake/ · ADR-0007', 'Body/Body 5', 'color/text/tertiary');

return { copy: copy.id, doc: doc.id, name: copy.name, stats, warnings: W.slice(0, 40), warningsTotal: W.length };
