// Borde specs -> Figma (variables y estilos). Cuerpo de una función async(data) para figma_execute (plugin Desktop Bridge).
// data = packages/tokens/dist/figma-variables.json (npm run tokens). `npm run figma:payload` arma el archivo listo para ejecutar.
// Idempotente: crea o actualiza por nombre. Nunca borra una variable o estilo que no esté en data (lo informa en `orphans`).
//   1. Colecciones en orden (Primitives → Semantic → Typography): los alias exigen que el destino exista.
//   2. Modos por nombre (Value · Light/Dark · Desktop/Mobile), scopes, code syntax WEB y descripción.
//   3. Text styles ligados a las variables de Typography (font-size); line-height y letter-spacing en % sin ligar
//      (Figma interpreta esas variables como px). Effect styles (Elevation/*) desde el CSS de las sombras.

const out = { created: 0, updated: 0, aliases: 0, textStyles: 0, effectStyles: 0, orphans: [], warnings: [] };
const W = (m) => out.warnings.length < 30 && out.warnings.push(m);
const hexToRgb = (h) => {
  const s = String(h).replace('#', '');
  const n = (i) => parseInt(s.slice(i, i + 2), 16) / 255;
  return s.length >= 8 ? { r: n(0), g: n(2), b: n(4), a: n(6) } : { r: n(0), g: n(2), b: n(4), a: 1 };
};

const existing = await figma.variables.getLocalVariableCollectionsAsync();
const byName = new Map(); // nombre completo de variable -> Variable (todas las colecciones)
const byId = new Map();
const LOCAL = new Map((await figma.variables.getLocalVariablesAsync()).map((v) => [v.id, v]));
for (const c of existing) for (const id of c.variableIds) { const v = LOCAL.get(id); if (!v) continue; byName.set(v.name, v); byId.set(id, v); }

const pending = []; // alias a resolver cuando todas las variables existen
for (const spec of data.collections) {
  let col = existing.find((c) => c.name === spec.name);
  if (!col) col = figma.variables.createVariableCollection(spec.name);
  // modos por nombre: el primero renombra el modo por defecto
  const modeId = {};
  spec.modes.forEach((m, i) => {
    let found = col.modes.find((x) => x.name === m);
    if (!found && i === 0 && col.modes.length === 1 && !spec.modes.includes(col.modes[0].name)) { col.renameMode(col.modes[0].modeId, m); found = col.modes[0]; }
    modeId[m] = found ? found.modeId : col.addMode(m);
  });
  col.hiddenFromPublishing = !!spec.hiddenFromPublishing;
  const wanted = new Set(spec.variables.map((v) => v.name));
  for (const id of col.variableIds) { const v = byId.get(id); if (v && !wanted.has(v.name)) out.orphans.push(spec.name + ': ' + v.name); }

  for (const def of spec.variables) {
    let v = byName.get(def.name);
    if (v && v.variableCollectionId !== col.id) { W('existe en otra colección: ' + def.name); continue; }
    if (v && v.resolvedType !== def.type) { W('tipo distinto, se omite: ' + def.name); continue; }
    if (!v) { v = figma.variables.createVariable(def.name, col, def.type); byName.set(def.name, v); out.created++; } else out.updated++;
    v.description = def.description || '';
    // Scopes tal cual vienen del repo: [] = la variable no aparece en ningún selector de Figma (z-index, motion…).
    try { v.scopes = def.scopes || []; } catch (e) { W('scopes ' + def.name); }
    if (def.codeSyntax && def.codeSyntax.WEB) v.setVariableCodeSyntax('WEB', def.codeSyntax.WEB);
    for (const [m, val] of Object.entries(def.valuesByMode)) {
      if (!(m in modeId)) continue;
      if (val.alias) { pending.push([v, modeId[m], val.alias]); continue; }
      const x = def.type === 'COLOR' ? hexToRgb(val.value) : def.type === 'FLOAT' ? Number(val.value) : String(val.value);
      v.setValueForMode(modeId[m], x);
    }
  }
}
for (const [v, mode, alias] of pending) {
  const target = byName.get(alias);
  if (!target) { W('alias sin destino: ' + v.name + ' -> ' + alias); continue; }
  v.setValueForMode(mode, figma.variables.createVariableAlias(target));
  out.aliases++;
}

// ---- text styles ----
const FONT = data.font || 'Inter';
// Nombre del estilo por peso: según la fuente es "Semi Bold" (Inter) o "SemiBold" (Hanken Grotesk, JetBrains Mono); se prueba cada variante.
const STYLE = { 100: ['Thin'], 200: ['Extra Light', 'ExtraLight'], 300: ['Light'], 400: ['Regular'], 500: ['Medium'], 600: ['Semi Bold', 'SemiBold'], 700: ['Bold'], 800: ['Extra Bold', 'ExtraBold'], 900: ['Black'] };
const FONT_MAP = data.fontMap || {};
const figmaFamily = (name) => FONT_MAP[name] || (name ? name.replace(/ Variable$/, '') : FONT);
const typo = data.collections.find((c) => c.name === 'Typography');
const typoBase = typo ? typo.modes[0] : null;
const raw = (name) => { const d = typo && typo.variables.find((x) => x.name === name); if (!d) return null; let val = d.valuesByMode[typoBase]; while (val && val.alias) { const t = data.collections.flatMap((c) => c.variables.map((x) => [c, x])).find(([, x]) => x.name === val.alias); val = t ? t[1].valuesByMode[t[0].modes[0]] : null; } return val ? val.value : null; };
const textStyles = await figma.getLocalTextStylesAsync();
for (const ts of data.textStyles || []) {
  const p = ts.boundVariables;
  const weight = Number(raw(p['font-weight'])) || 400;
  const family = figmaFamily(raw(p['font-family']));
  let fontName = null;
  for (const style of STYLE[weight] || ['Regular']) {
    try { await figma.loadFontAsync({ family, style }); fontName = { family, style }; break; } catch (e) { /* probar el siguiente nombre */ }
  }
  if (!fontName) { W('fuente no disponible: ' + family + ' (peso ' + weight + ')'); continue; }
  let s = textStyles.find((x) => x.name === ts.name);
  if (!s) { s = figma.createTextStyle(); s.name = ts.name; }
  s.fontName = fontName;
  s.fontSize = Number(raw(p['font-size'])) || 16;
  const lh = Number(raw(p['line-height']));
  if (lh) s.lineHeight = { value: lh, unit: 'PERCENT' };
  const ls = Number(raw(p['letter-spacing']));
  s.letterSpacing = { value: ls || 0, unit: 'PERCENT' };
  s.textCase = ts.textCase || 'ORIGINAL';
  const sizeVar = byName.get(p['font-size']);
  if (sizeVar) { try { s.setBoundVariable('fontSize', sizeVar); } catch (e) { W('fontSize ' + ts.name); } }
  out.textStyles++;
}

// ---- effect styles (sombras) ----
const parseShadow = (css) => String(css).split(/,(?![^(]*\))/).map((part) => {
  const color = (part.match(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/) || ['rgba(0,0,0,0.1)'])[0];
  const nums = part.replace(color, '').trim().split(/\s+/).map((n) => parseFloat(n) || 0);
  let c = { r: 0, g: 0, b: 0, a: 1 };
  if (color.startsWith('#')) c = hexToRgb(color);
  else { const [r, g, b, a] = color.replace(/rgba?\(|\)/g, '').split(',').map(Number); c = { r: r / 255, g: g / 255, b: b / 255, a: a === undefined ? 1 : a }; }
  return { type: 'DROP_SHADOW', color: c, offset: { x: nums[0] || 0, y: nums[1] || 0 }, radius: nums[2] || 0, spread: nums[3] || 0, visible: true, blendMode: 'NORMAL' };
});
const effectStyles = await figma.getLocalEffectStylesAsync();
for (const es of data.effectStyles || []) {
  let s = effectStyles.find((x) => x.name === es.name);
  if (!s) { s = figma.createEffectStyle(); s.name = es.name; }
  s.effects = parseShadow(es.css);
  s.description = 'Desde ' + es.from;
  out.effectStyles++;
}

figma.root.setPluginData('dsSystem', data.system || '');
return out;
