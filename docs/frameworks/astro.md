# Astro

Adaptador: `adapters/astro/src` (`Button.astro`, `Input.astro`, `Card.astro`, `Badge.astro`). Componentes de servidor: las clases se calculan en el build y la página no envía JavaScript de los componentes. Verificado con Astro 7 (Node 24) y Astro 6 (Node 22.17): `astro build`, `astro check` (0 errores) y ruta base de GitHub Pages.

## Crear una app
```bash
npm run add:app -- --framework astro --name web
npm run dev -w apps/web          # http://localhost:4321 (si el playground usa ese puerto, Astro elige otro)
npm run build -w apps/web        # dist/
```
Qué hace:
- `npm create astro@latest web -- --template minimal --no --skip-houston --no-git`.
- Copia el adaptador a `src/ds`.
- Reemplaza `src/pages/index.astro` por una pantalla de ejemplo que importa `@ds/css/ds.css`.
- `astro.config.mjs` con `base: process.env.BASE_PATH ?? '/'` (GitHub Pages).
- Dependencias `@ds/core`, `@ds/css`, `@ds/tokens`. Con Node anterior a 22.23.4 fija Astro 6 (Astro 7 exige esa versión) y lo avisa.

## Proyecto existente
```bash
npm run add:app -- --framework astro --target ../mi-sitio      # copia a ../mi-sitio/src/ds
cd ../mi-sitio && npm install @<scope>/core @<scope>/css @<scope>/tokens
```
Importa los estilos una vez, en el layout base:
```astro
---
import '@<scope>/css/ds.css';
---
```

## Uso
```astro
---
import { Badge, Button, Card, Input } from '../ds';
---
<Button variant="primary" size="lg">Explorar el sistema</Button>
<Button href="/docs">Ver documentación <svg slot="icon" …></svg></Button>   <!-- enlace: nunca se deshabilita -->
<Input label="Correo de trabajo" name="email" type="email" helper="Nunca lo compartimos." invalid={hasError} />
<Card title="Tokens" description="Tres capas" padding="md">
  <Badge slot="eyebrow" tone="category" category="orange">Nuevo</Badge>
  <Button slot="footer" variant="outline">Abrir</Button>
</Card>
<Card interactive href="/tokens"><Fragment slot="title">Título con <em>HTML</em></Fragment></Card>
```
- `class` en un componente añade clases a su raíz (capa extensions, revisada por `lint:consumption` y `coherence`).
- Slots: `icon` (Button); `eyebrow`, `title`, `description`, `footer` y el slot por defecto (Card). `title` y `description` también aceptan prop de texto.

## Interactividad e islas
Los componentes del sistema son HTML estático: el comportamiento va en un `<script>` de la página (como el formulario del ejemplo) o en una isla de otro framework. Para islas de React, Vue o Svelte (`npx astro add react`), usa el adaptador de ese framework dentro de la isla: comparten clases y CSS, así que se ven igual.

## Tema oscuro
`<html data-theme="dark">` (o sin atributo para seguir al sistema). Para un selector de tema, guarda la preferencia en `localStorage` y aplícala con un `<script is:inline>` en el `<head>` para evitar parpadeos.

## Deploy
| Destino | Cómo |
|---|---|
| GitHub Pages | `"pagesApp": "web"` en `ds.config.json`; el workflow define `BASE_PATH` y publica `dist` |
| Vercel / Netlify | Raíz `apps/web`, salida `dist` (estático). Para SSR añade el adaptador (`npx astro add vercel` o `netlify`) |
| Servidor propio | `npx astro add node` y `node dist/server/entry.mjs` |

En Windows con Git Bash, para probar la ruta base en local: `MSYS_NO_PATHCONV=1 BASE_PATH=/mi-repo/ npm run build -w apps/web`.
