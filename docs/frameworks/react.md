# React

Adaptador: `adapters/react/src` (`Button`, `Input`, `Card`, `Badge`). Verificado con React 19 + Vite 8 (`tsc -b && vite build`).

## Crear una app
```bash
npm run add:app -- --framework react --name web
npm run dev -w apps/web          # http://localhost:5173
npm run build -w apps/web
```
Qué hace: `npm create vite@latest web -- --template react-ts`, copia el adaptador a `apps/web/src/ds`, reemplaza `App.tsx` por una pantalla de ejemplo, quita `index.css`/`App.css` de la plantilla, añade `import '@ds/css/ds.css'` en `main.tsx`, `base: process.env.BASE_PATH` en `vite.config.ts` y las dependencias `@ds/core`, `@ds/css`, `@ds/tokens`.

## Proyecto existente (Remix, CRA, Vite…)
Para Next.js hay una opción propia con layout, Server Components y exportación estática: [next.md](next.md).

```bash
npm run add:app -- --framework react --target ../mi-app      # copia a ../mi-app/src/ds
cd ../mi-app && npm install @<scope>/core @<scope>/css @<scope>/tokens
```
Importa una vez los estilos:
- Vite/CRA: `import '@<scope>/css/ds.css'` en `main.tsx`.

## Uso
```tsx
import { Badge, Button, Card, Input } from './ds';
import { Link } from 'react-router';

<Button variant="primary" size="lg" onClick={save}>Guardar cambios</Button>
<Button href="/docs" linkAs={Link}>Ver documentación</Button>       {/* enlace: nunca se deshabilita */}
<Button variant="ghost" aria-label="Cerrar" icon={<XIcon />}>{''}</Button>
<Input label="Correo de trabajo" name="email" type="email" helper="Nunca lo compartimos." invalid={!!error} />
<Card title="Tokens" description="Tres capas" eyebrow={<Badge tone="category" category="blue">Nuevo</Badge>} footer={<Button variant="outline">Abrir</Button>} />
```
Las props son las del contrato (`ButtonContract`, `InputContract`…, exportadas por `@ds/core`), más las nativas del elemento. `className` añade clases de la capa extensions.

## Tema oscuro
```tsx
document.documentElement.dataset.theme = 'dark';   // 'light' fuerza claro; sin atributo sigue al sistema
```

## Pruebas
Vitest + Testing Library + axe-core funcionan sin configuración especial: `render(<Button>Guardar</Button>)` y `axe.run(container)`. Los requisitos MUST están en `specs/requirements/*.a11y.md`.

## Deploy
GitHub Pages: `"pagesApp": "web"` en `ds.config.json → github`. Vercel/Netlify: raíz `apps/web`, salida `dist`. Ver [05-despliegue.md](../05-despliegue.md).
