---
name: ds-add-framework
description: Conecta una app al design system (React, Next.js, Astro, Vue, Angular, React Native o HTML puro), dentro del monorepo o en un repo existente, y la deja compilando y lista para desplegar. Usar cuando piden "crea una app", "usa el design system en mi proyecto" o "agrega soporte para <framework>".
---

# Conectar una app

## App nueva en el monorepo
```bash
npm run add:app -- --framework <react|next|astro|vue|angular|react-native|vanilla> --name <nombre>
npm run build -w apps/<nombre>        # React Native: cd apps/<nombre> && npx tsc --noEmit && npx expo export
npm run lint:consumption              # la app solo puede usar tokens semánticos
```
El script usa el generador oficial (create-vite, create-next-app, create-astro, Angular CLI, create-expo-app), copia el adaptador en la app, quita los estilos de la plantilla y conecta `ds.css`. Revisa la salida: si algún paso dice ⚠, complétalo a mano siguiendo `docs/frameworks/<framework>.md`.

## Proyecto existente (otro repo)
```bash
npm run add:app -- --framework <fw> --target <ruta-al-proyecto>
```
Copia el adaptador e imprime los pasos de instalación de los paquetes publicados (GitHub Packages). No modifiques archivos de ese proyecto fuera de la carpeta del adaptador sin confirmación.

## Un framework que no está en la lista (Svelte, Solid, Lit, Flutter…)
1. Lee `docs/01-arquitectura.md → Superficies`. Web: el adaptador solo necesita `@ds/core` (clases) + `@ds/css/ds.css`. Nativo no-React: consume `@ds/tokens/tokens.json` o `tokens.native.js` y replica el resolutor de `packages/native/src/_runtime.js`.
2. Crea `adapters/<framework>/src` con un componente por contrato (estructura, semántica y a11y; sin estilos propios) y un `README.md`.
3. Añade el framework a `scripts/add-app.mjs → FW` y al mapa `ADAPTERS` de `scripts/generate.mjs` (avisa de los que falten).
4. Escribe un ADR (`ds-adr`) si el framework introduce una superficie nueva.

## Despliegue
Web: pon `"pagesApp": "<nombre>"` en `ds.config.json → github` y el workflow `pages.yml` la publica. Otras opciones (Vercel, Netlify, EAS) en `docs/05-despliegue.md`.
