// Interacción del playground. Usa el MISMO adaptador HTML que el build (adapters/vanilla) y el mismo @ds/core
// (resuelto con el import map de index.html): el navegador y Node producen el mismo HTML.
import * as ds from './vanilla/index.js';

// ---------- tema ----------
const theme = document.getElementById('pg-theme');
try {
  theme.value = localStorage.getItem('ds-theme') ?? '';
} catch {}
theme.addEventListener('change', () => {
  if (theme.value) document.documentElement.dataset.theme = theme.value;
  else delete document.documentElement.dataset.theme;
  try {
    if (theme.value) localStorage.setItem('ds-theme', theme.value);
    else localStorage.removeItem('ds-theme');
  } catch {}
  for (const f of document.querySelectorAll('.pg-screen iframe')) f.contentWindow.location.reload();
});

// ---------- pestañas de código (patrón ARIA tabs) ----------
for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    }
    tab.focus();
  };
  list.addEventListener('click', (e) => e.target.closest('[role="tab"]') && select(e.target.closest('[role="tab"]')));
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
}

// ---------- copiar ----------
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.parentElement.querySelector('code').textContent);
    btn.textContent = 'Copiado';
    setTimeout(() => (btn.textContent = 'Copiar'), 1500);
  } catch {
    btn.textContent = 'Selecciona y copia';
  }
});

// ---------- props en vivo ----------
const specs = JSON.parse(document.getElementById('pg-specs').textContent);
// checkbox.a11y: indeterminate es una propiedad del input; el HTML la anuncia con data-indeterminate.
const markIndeterminate = (root) => root.querySelectorAll('input[data-indeterminate]').forEach((i) => (i.indeterminate = true));
markIndeterminate(document);

for (const live of document.querySelectorAll('[data-component]')) {
  const name = live.dataset.component;
  const fn = ds[live.dataset.render];
  const form = live.querySelector('form');
  const preview = live.querySelector('[data-live-preview]');
  const code = live.querySelector('[data-live-code]');
  const update = () => {
    const props = {};
    const content = {};
    for (const el of form.querySelectorAll('[data-prop], [data-slot]')) {
      const value = el.type === 'checkbox' ? el.checked : el.value;
      if (el.dataset.slot) content[el.dataset.slot] = value;
      else props[el.dataset.prop] = value;
    }
    if (name === 'Input' || name === 'Select') props.id = `${live.closest('section').id}-live`;
    if (name === 'Breadcrumb' || name === 'Tabs' || name === 'SideNav') props.ariaLabel = `${name} en vivo`;
    const out = fn(props, content);
    preview.innerHTML = out;
    markIndeterminate(preview);
    code.textContent = out;
  };
  if (!fn || !specs[name]) continue;
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
}

// ---------- pantallas ----------
for (const select of document.querySelectorAll('[data-screen-state]')) {
  const view = document.getElementById(select.dataset.screenState);
  const frame = document.createElement('iframe');
  frame.title = view.dataset.screenTitle;
  const show = () => {
    frame.src = select.value;
    view.querySelector('a').href = select.value;
  };
  select.addEventListener('change', show);
  show();
  view.prepend(frame);
}
