# ADR-0005 · Adaptadores por framework: código copiado en la app, paquetes generados compartidos

## 1. Metadata
- Autor: plantilla del boilerplate
- Fecha: 2026-10-21
- Estado: Aceptado

## 2. Contexto
Cada framework necesita componentes idiomáticos (JSX, SFC de Vue, componentes standalone de Angular, componentes de React Native). Publicar un paquete por framework exige un build distinto para cada uno (Angular necesita ng-packagr; Vue, compilar SFC) y declarar peer dependencies que inflan la instalación del monorepo.

## 3. Problema
¿Cómo entregar componentes idiomáticos para 5+ frameworks sin mantener 5 cadenas de build ni acoplar el monorepo a todos ellos?

## 4. Alternativas
1. Un paquete publicado por framework. Máxima comodidad para quien consume; alto costo de build y de versiones.
2. Web Components para todos. Un solo build, pero integración irregular con formularios, SSR y React Native.
3. **Paquetes agnósticos publicados (`tokens`, `core`, `css`, `native`) + adaptadores como código fuente que `npm run add:app` copia en la app** (elegida; modelo "copy-in", como shadcn/ui).

## 5. Decisión
- Se publican solo los paquetes generados, que no dependen de ningún framework.
- `adapters/<framework>/src` tiene un componente por contrato con estructura, semántica y accesibilidad, sin estilos propios. `add:app` lo copia a `src/ds` (o `src/app/ds` en Angular) junto con una pantalla de ejemplo.
- `lint:consumption` y `coherence` revisan también el código copiado en las apps.
- Un adaptador cambia solo cuando cambia la **API** del contrato (prop, parte, slot). Un cambio de token o de estilo llega a todas las apps al actualizar `core`, `css` o `native`, sin tocar el adaptador.

## 6. Consecuencias
- (+) Cero peer dependencies en el monorepo; cada app usa su versión del framework.
- (+) El equipo de la app puede leer y ajustar el adaptador (es su código).
- (−) Una mejora en un adaptador no llega sola a las apps que ya lo copiaron: se vuelve a copiar (`add:app --target`) y se revisa el diff. El PR del contrato lo avisa.

## 7. Otras consideraciones
Verificado el 2026-10-21 con Node 24.22: React 19 + Vite 8, Next.js 16 (App Router, servidor y exportación estática; reutiliza el adaptador de React), Astro 7 (`astro check` sin errores), Vue 3 + Vite 8, Angular 22, Expo (React Native: tipos y bundle de Metro) y HTML con Vite compilan con su adaptador y la pantalla de ejemplo. Con Node 22.17 se verificaron también los respaldos que `add:app` elige solo: Angular 21 y Astro 6.
