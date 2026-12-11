# Adaptadores por framework

Un componente por contrato y por framework. **Solo** estructura, semántica y accesibilidad: los estilos salen de `@ds/core` + `@ds/css` (web) o `@ds/native` (React Native), generados desde `/specs` (ADR-0003, ADR-0005).

| Carpeta | Componentes | Estilos | Pantalla de ejemplo |
|---|---|---|---|
| `react/` | Los 32 contratos: `Button`, `Input` (`'use client'`), `Card`, `Table`… | clases de `@ds/core` + `ds.css` | `example/App.tsx` |
| `next/` | usa `react/src` | ídem | `example/layout.tsx`, `page.tsx`, `contact-form.tsx`, `next.config.ts` |
| `astro/` | Los 32: `Button.astro`, `Input.astro`… (sin JS en el cliente) | ídem | `example/index.astro`, `astro.config.mjs` |
| `vue/` | Los 32: `DsButton`, `DsInput` (v-model)… | ídem | `example/App.vue` |
| `angular/` | Los 32: `ds-button`, `ds-input` (ControlValueAccessor)…, `DS_COMPONENTS` | ídem | `example/ds-demo.ts` |
| `react-native/` | 29: todos menos `Icon`, `Logo` y `ProgressRing` (no hay SVG nativo, ADR-0016); `DsThemeProvider`, `useToken` | `@ds/native` por tema | `example/App.tsx` |
| `vanilla/` | Los 32: `renderButton`, `renderInput`…, `toElement` | `ds.css` | `example/main.js` |
| `_shared/app.css` | Maquetación de las pantallas de ejemplo (solo tokens) | — | — |

No se instalan como paquetes: `npm run add:app` los **copia** dentro de cada app (`src/ds`), donde el equipo puede leerlos y ajustarlos. `npm run lint:consumption` revisa tanto esta carpeta como las copias.

Reglas para editar un adaptador:
1. Nada de estilos propios (`style`, hex, px, clases de utilidades). Solo las clases o estilos que devuelve el resolutor del contrato, más la clase/estilo extra que pase la app.
2. HTML semántico y atributos de a11y según `specs/requirements/<componente>.a11y.md` (p. ej. `type="button"` por defecto, `<a>` si hay `href` y nunca deshabilitado, `aria-describedby` en la ayuda del input).
3. Mismos nombres de props que el contrato. Si cambia la API del contrato, cambian todos los adaptadores en el mismo PR (`npm run verify:adapters` los compila).
4. Componente nuevo: skill `ds-new-component`. `npm run generate` avisa de los que faltan.
