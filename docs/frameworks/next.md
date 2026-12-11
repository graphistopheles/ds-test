# Next.js (App Router)

Next.js usa el **adaptador de React** (`adapters/react/src`) más un layout, una página y un `next.config.ts` propios (`adapters/next/example`). Verificado con Next.js 16 (Turbopack): `next build` en modo servidor y exportación estática con ruta base, e hidratación del formulario en el navegador.

## Crear una app
```bash
npm run add:app -- --framework next --name web
npm run dev -w apps/web          # http://localhost:3000
npm run build -w apps/web
```
Qué hace:
- `npx create-next-app@latest web --ts --app --src-dir --empty --no-tailwind --no-eslint --import-alias "@/*" --skip-install`.
- Copia el adaptador de React a `src/ds` (importable como `@/ds`).
- `src/app/layout.tsx`: `import '@ds/css/ds.css'` y `lang="es"`.
- `src/app/page.tsx` (Server Component) + `src/app/contact-form.tsx` (`'use client'`).
- `next.config.ts`: exportación estática solo cuando existe `BASE_PATH` (GitHub Pages).
- Dependencias `@ds/core`, `@ds/css`, `@ds/tokens` y `"ds": { "framework": "next", "deployDir": "out" }`.

## Server y Client Components
| Componente | ¿Server Component? | Por qué |
|---|---|---|
| `Button`, `Card`, `Badge` | Sí | Sin estado ni efectos; las clases se calculan en el servidor |
| `Input` | Cliente (`'use client'` en el adaptador) | Control de formulario que recibe handlers |
| Cualquier componente con `onClick`, `onChange`… | Debe usarse desde un componente cliente | Las funciones no se serializan del servidor al cliente |

```tsx
// src/app/page.tsx (servidor)
import Link from 'next/link';
import { Button, Card } from '@/ds';

<Card title="Tokens" description="Tres capas" footer={<Button href="/tokens" linkAs={Link}>Ver tokens</Button>} />
```
```tsx
// src/app/contact-form.tsx
'use client';
import { Button, Input } from '@/ds';

<Input label="Correo de trabajo" name="email" type="email" onChange={(e) => setEmail(e.target.value)} />
<Button type="submit" onClick={send}>Enviar</Button>
```
`linkAs={Link}` hace que `Button` y `Card` interactiva naveguen con el router de Next.js sin perder el contrato (un enlace nunca se deshabilita).

## Proyecto existente
```bash
npm run add:app -- --framework next --target ../mi-app      # copia el adaptador a ../mi-app/src/ds
cd ../mi-app && npm install @<scope>/core @<scope>/css @<scope>/tokens
```
En `app/layout.tsx` (o `src/app/layout.tsx`): `import '@<scope>/css/ds.css';` antes de tus estilos globales. Si tu proyecto usa Tailwind, puedes además `@import '@<scope>/tokens/theme.css';` en tu CSS global para tener utilidades solo semánticas.

## Tema oscuro
Sin atributo sigue al sistema. Para un selector de tema, pon `data-theme` en `<html>` (p. ej. con `next-themes` usando `attribute="data-theme"`) y añade `suppressHydrationWarning` en `<html>`.

## Deploy
| Destino | Cómo |
|---|---|
| Vercel | Root Directory `apps/web`; sin `BASE_PATH` → SSR, rutas dinámicas y Server Actions disponibles |
| GitHub Pages | `"pagesApp": "web"` en `ds.config.json`; el workflow define `BASE_PATH=/<repo>/` → `output: 'export'` en `out/`. Solo rutas estáticas (sin Server Actions ni rutas dinámicas sin `generateStaticParams`) |
| Servidor propio | `npm run build -w apps/web && npm run start -w apps/web` (Node) o `output: 'standalone'` para Docker |

En Windows con Git Bash, para probar la exportación local: `MSYS_NO_PATHCONV=1 BASE_PATH=/mi-repo/ npm run build -w apps/web` (sin `MSYS_NO_PATHCONV`, Git Bash convierte `/mi-repo/` en una ruta de Windows).
