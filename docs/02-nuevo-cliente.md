# Alta de un cliente nuevo

Tiempo estimado: 30–60 minutos si el cliente ya tiene color de marca y archivo de Figma. Con Claude Code puedes delegarlo entero: `/ds-onboard`.

## 0. Preparar la plantilla (una sola vez)
Si la plantilla ya está en GitHub marcada como *Template repository*, salta este paso. Si la tienes como carpeta:
```bash
cd ds-boilerplate
git status || (git init -b main && git add -A && git commit -m "chore: boilerplate")   # solo si aún no es un repo git
gh repo create <tu-org>/ds-boilerplate --private --source . --push
gh repo edit <tu-org>/ds-boilerplate --template
```
Para que otras cuentas la usen como plantilla siendo privada, necesitan acceso de lectura al repo.

## 1. Datos que necesitas
| Dato | Ejemplo | Dónde termina |
|---|---|---|
| Nombre del sistema | `Acme Design` | `ds.config.json → name`, playground, Figma |
| Dueño y repo en GitHub | `acme-inc` / `acme-ds` | `ds.config.json → github`, `package.json → repository` |
| Scope npm | `@acme-inc` (en GitHub Packages = dueño en minúsculas) | Nombre de los paquetes |
| Prefijo CSS | `acme` | Clases `.acme-button`, capas `@layer acme.components` |
| Color de marca | `#0F766E` | Paleta `brand` 50–950 (tu color exacto en 500) |
| Archivo de Figma | `https://www.figma.com/design/…` | `ds.config.json → figma.fileUrl` |
| Fuente en Figma | `Inter` | Text styles y textos de los componentes en Figma |

## 2. Crear y personalizar
```bash
gh repo create acme-inc/acme-ds --template <tu-org>/ds-boilerplate --private --clone
cd acme-ds
npm install
npm run init -- --name "Acme Design" --owner acme-inc --repo acme-ds --prefix acme --brand "#0F766E" \
                --figma-url "https://www.figma.com/design/<id>/<nombre>" --font Inter --yes
npm run doctor
```
Sin `--yes` y sin flags, `init` pregunta cada dato.

### Si el contraste falla
`init` termina con ✖ y el detalle (`contraste 3.9:1 < 4.5:1 en root (color.text.on-brand sobre color.bg.fill-primary)`). Opciones, de menos a más invasiva:
1. Un tono de marca más oscuro (`--brand`), o usar `brand.600` para los rellenos: en `specs/tokens/semantic/color.light.json` cambia `fill-primary` a `{brand.600}` y sus estados a `700`/`800`.
2. Texto oscuro sobre marca clara: `color.text.on-brand` → `{neutral.950}` (revisa que el resto de usos siga pasando).
3. Revisa también `color.dark.json`: en el tema oscuro los rellenos usan `brand.300` y el texto `neutral.950`.
Nunca relajes el gate: es la promesa de accesibilidad del sistema.

### Otras paletas
Neutral, los estados (success, warning, error e info) y las 7 categóricas vienen con valores probados. La rampa `brand-secundario` es del producto de ejemplo (ver sección 3). Para reemplazarlas, edita `specs/tokens/primitives/color.json` (o pide a Claude que genere una paleta con `scripts/lib/color.mjs → palette(hex)`) y ejecuta `npm run check`.

### Tipografía
`specs/tokens/primitives/typography.json` (familias, tamaños, pesos, interlineados). Hay tres familias:

| Token | Fuente por defecto | Se usa en |
|---|---|---|
| `font-family.sans` | Inter | Toda la interfaz (`heading`, `label`, `body`, `caption`) |
| `font-family.display` | Hanken Grotesk | Titulares de marca (`display-1..3`) |
| `font-family.mono` | JetBrains Mono | Código y datos tabulares (`typography.family.code`) |

Para cambiar una, edita el primer nombre de su pila y ejecuta `npm run check`. La fuente web la carga cada app; el token solo declara la pila:

```bash
npm i @fontsource-variable/inter @fontsource-variable/hanken-grotesk @fontsource-variable/jetbrains-mono
```
```js
import '@fontsource-variable/inter';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';
```

(Las fuentes variables de Fontsource se llaman `Inter Variable`, `Hanken Grotesk Variable`…: por eso la pila las lista primero y luego la estática.) En React Native, cárgalas con `expo-font`.

**En Figma** cada text style usa la familia de su token, sin el sufijo ` Variable`: `display-*` sale en Hanken Grotesk y el resto en Inter. Las tres fuentes deben estar instaladas en Figma. `ds.config.json → figma.font` fija la de la interfaz (sans) y `figma.fontMap` corrige el nombre de cualquier otra si no coincide con el de Figma (`{ "Hanken Grotesk Variable": "Hanken Grotesk" }`).

## 3. Reemplazar el contenido de ejemplo
`init` cambia la identidad, pero la plantilla trae piezas de muestra para que se vea cómo funciona cada capa. Revísalas antes del primer release:

| Pieza | Dónde | Qué hacer |
|---|---|---|
| Logo de muestra | `specs/logo/logo.svg` y `label` por defecto en `specs/components/logo.spec.json` | Pon el SVG de la marca (con `viewBox`, sin scripts ni enlaces) y su nombre como `label` por defecto. `npm run check` lo vuelve a generar (ADR-0018). |
| Producto de ejemplo `secundario` | `ds.config.json → products`, `specs/tokens/product/`, rampa `brand-secundario` en `specs/tokens/primitives/color.json` | Si el cliente tiene una segunda marca, renómbralo y genera su rampa (`scripts/lib/color.mjs → palette(hex)`). Si no, borra las tres cosas y quita `"product": "secundario"` de `specs/screens/login.screen.json` (ADR-0015). |
| Pantallas de ejemplo | `specs/screens/inicio.screen.json`, `login.screen.json` y sus `specs/requirements/*.screen.md` | Bórralas o reemplázalas por las del producto (`/ds-figma-intake`). El sistema funciona con cero pantallas (ADR-0007). |
| Textos de ejemplo | `examples` de cada contrato en `specs/components/` | Opcional: cámbialos por textos del producto para que el playground hable su idioma. |
| Historial | `specs/CHANGELOG.md`, `specs/adr/` | Los ADR 0006 a 0018 describen decisiones tomadas con un primer cliente; las notas de la plantilla lo indican. Se conservan como contexto: un ADR nuevo puede reemplazar a cualquiera. |
| Responsables | `.github/CODEOWNERS` | Pon equipos o personas reales. |

Las pruebas no dependen de estas piezas: usan sus propios datos en `tests/fixtures/`, así que `npm test` sigue en verde después de borrarlas.

## 4. Publicar
```bash
git add -A && git commit -m "chore: alta de Acme Design" && git push
npm run github:setup
```
`github:setup` (pide confirmación en cada paso): crea etiquetas (`needs-decision`, `figma`, `tokens`, `component`, `a11y`, `breaking`, `guardian`, `adapter`), activa GitHub Pages con GitHub Actions y protege `main` (PR + checks `verify` y `coherence`). En repos privados de cuentas gratuitas la protección de ramas no está disponible.

Al terminar el workflow `pages.yml`, el playground queda en `https://acme-inc.github.io/acme-ds/`.

## 5. Figma
Con el plugin Desktop Bridge abierto en el archivo del cliente: `/ds-figma-bootstrap` (detalle en [03-disenador.md](03-disenador.md)).

## 6. Primeras apps
```bash
npm run add:app -- --framework react --name web
npm run add:app -- --framework react-native --name mobile
```

## Checklist de entrega
- [ ] `npm run doctor` sin bloqueantes; `npm run check` y `npm test` en verde.
- [ ] Contenido de ejemplo revisado (sección 3): logo, producto `secundario` y pantallas de ejemplo.
- [ ] Repo creado, CI en verde en `main`, playground publicado.
- [ ] Figma con colecciones, estilos y componentes; `roundtrip` y `roundtrip:tokens` con diff vacío.
- [ ] `.github/CODEOWNERS` con responsables reales; protección de `main` activa.
- [ ] (Opcional) secreto `ANTHROPIC_API_KEY` para `claude.yml`.
- [ ] ADR-0004 ratificado por el equipo del cliente (cambiar estado a Aceptado por PR).
- [ ] Equipo de diseño con el MCP configurado; equipo de desarrollo con acceso a GitHub Packages (`read:packages`).
