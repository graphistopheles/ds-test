---
name: ds-onboard
description: Da de alta un design system para un cliente nuevo a partir de este boilerplate (nombre, scope, marca, repo de GitHub, Figma) y lo deja verificado y publicado. Usar cuando alguien dice "nuevo cliente", "empezar un design system", "configura el boilerplate" o tras clonar la plantilla.
---

# Alta de un cliente

Objetivo: en menos de una hora, repo nuevo con CI verde, playground publicado y Figma con variables y componentes.

## 1. Datos (pregunta solo lo que falte)
Nombre del sistema · dueño y nombre del repo en GitHub · color de marca (hex) · prefijo CSS · URL del archivo de Figma (vacío vale) · fuente instalada en Figma.
El scope npm es `@<dueño en minúsculas>` si se publicará en GitHub Packages.

## 2. Personalizar y verificar
```bash
npm install
npm run init -- --name "<Nombre>" --owner <dueño> --repo <repo> --prefix <prefijo> --brand "<#hex>" --figma-url "<url>" --yes
npm run doctor
```
Si `init` marca contraste (✖), la marca es demasiado clara para texto blanco: propone un tono más oscuro o cambia el alias de `color.text.on-brand` / `color.bg.fill-primary` en `specs/tokens/semantic/color.light.json` (y su par en `color.dark.json`). Nunca relajes el gate.

## 2b. Contenido de ejemplo (pregunta una cosa a la vez)
La plantilla trae piezas de muestra (`docs/02-nuevo-cliente.md`, sección 3). Pregunta:
1. ¿Hay SVG del logo? Si lo hay, reemplaza `specs/logo/logo.svg` y el `label` por defecto de `specs/components/logo.spec.json`.
2. ¿Hay una segunda marca? Sí → renombra el producto `secundario` y genera su rampa desde su hex. No → borra `ds.config.json → products`, `specs/tokens/product/`, la rampa `brand-secundario` y el `"product"` de `specs/screens/login.screen.json`.
3. ¿Se quedan las pantallas de ejemplo (Inicio, Login)? Si no, bórralas con sus `specs/requirements/*.screen.md`.
Después: `npm run check && npm test`. Las pruebas usan `tests/fixtures/` y no dependen de estas piezas.

## 3. Repo y GitHub (acciones externas: confirma con la persona antes de cada una)
```bash
git init -b main && git add -A && git commit -m "chore: alta de <Nombre>"
gh repo create <dueño>/<repo> --private --source . --push   # o --public
npm run github:setup        # etiquetas, Pages, protección de main (pregunta paso a paso)
```
Si `gh` no está, explica cómo crear el repo vacío en github.com y hacer `git remote add origin … && git push -u origin main`. Nunca pidas ni manejes contraseñas o tokens en el chat.

## 4. Figma
Sigue la skill `ds-figma-bootstrap`.

## 5. Primera app (si la piden)
`npm run add:app -- --framework <react|vue|angular|react-native|vanilla> --name <nombre>` y PR.

## Entrega
Resumen con: URL del repo, URL de Pages (`https://<dueño>.github.io/<repo>/`), estado de `npm run doctor`, y lo que quedó pendiente para la persona (p. ej. CODEOWNERS, secreto ANTHROPIC_API_KEY para `claude.yml`).
