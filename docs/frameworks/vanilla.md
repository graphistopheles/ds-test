# HTML puro (sin framework)

Dos formas, ambas sin dependencias de framework:
1. **Marcado + CSS**: copia el HTML de cualquier ejemplo del playground (pestaña HTML) y enlaza `ds.css`. Sirve para sitios estáticos, CMS, correos internos, Django/Rails/PHP/Blade/Twig, etc.
2. **Adaptador JS** (`adapters/vanilla/src`): `renderButton`, `renderInput`, `renderCard`, `renderBadge` devuelven HTML (escapado) y `toElement` lo convierte en nodos. Funciona en el navegador y en Node (SSR, generadores estáticos): el playground se construye con él.

## Crear una app (Vite)
```bash
npm run add:app -- --framework vanilla --name web
npm run dev -w apps/web
npm run build -w apps/web
```
Qué hace: `npm create vite@latest web -- --template vanilla`, copia el adaptador a `src/ds`, reemplaza `main.js` por una pantalla de ejemplo, quita los estilos de la plantilla y crea `vite.config.js` con `base` configurable.

## Sin bundler
```html
<link rel="stylesheet" href="/vendor/ds.css">           <!-- copia de packages/css/dist/ds.css -->
<script type="importmap">{ "imports": { "@ds/core": "/vendor/core/index.js" } }</script>   <!-- copia de packages/core/src -->
<script type="module">
  import { renderButton, toElement } from '/vendor/ds/index.js';   // copia de adapters/vanilla/src
  document.body.append(toElement(renderButton({ variant: 'primary' }, { label: 'Guardar' })));
</script>
```

## Marcado (contrato → clases)
```html
<button class="ds-button ds-button--variant-primary ds-button--size-md" type="button">
  <span class="ds-button__label">Guardar</span>
</button>

<div class="ds-input ds-input--invalid-true">
  <label class="ds-input__label" for="email">Correo de trabajo</label>
  <input class="ds-input__control" id="email" name="email" type="email" autocomplete="email" aria-invalid="true" aria-describedby="email-helper">
  <p class="ds-input__helper" id="email-helper">Escribe un correo con el formato nombre@empresa.com</p>
</div>
```
Reglas: raíz `.<prefijo>-<componente>`, una clase `--<prop>-<valor>` por cada prop con variantes (incluidos los valores por defecto), partes `__<parte>`. Los atributos de a11y (`type`, `aria-*`, `for`/`id`) son parte del contrato: revisa `specs/requirements/*.a11y.md`.

## Tema oscuro
```html
<html data-theme="dark">   <!-- "light" fuerza claro; sin atributo sigue al sistema -->
```

## Deploy
Cualquier hosting estático. Con Pages: `"pagesApp": "web"`.
