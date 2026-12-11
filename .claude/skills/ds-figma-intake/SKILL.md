---
name: ds-figma-intake
description: Convierte un archivo de Figma de producto (pantallas que aún no siguen el sistema) en tokens, contratos de componente y pantallas del repo, entrevistando al diseñador por fases y entregando cada fase como pull request. Usar cuando el diseñador comparte un enlace de Figma y pide "pasa mi diseño al sistema", "estructura el repo desde mi Figma" o "agregué pantallas/componentes nuevos".
---

# Figma de producto → sistema (entrevista por fases)

A diferencia de `ds-figma-to-specs` (que sincroniza un archivo que **ya** sigue el sistema), aquí el archivo trae valores sueltos, componentes locales y pantallas sin contrato. Tu trabajo es **medir, proponer y preguntar**; el diseñador decide lo ambiguo y cada fase termina en un PR.

Fuentes de verdad que mandan sobre esta skill: `AGENTS.md`, ADR-0002 (capas y modos), ADR-0004 (precedencia), ADR-0007 (bitácora de intake y pantallas) y `specs/requirements/general.md`.

## Protocolo de preguntas
- **Nunca preguntes lo que puedes medir.** Primero extraes (variables, estilos, capas, frecuencias, capturas); preguntas solo lo que una medición no resuelve: intención, nombre, rol, comportamiento.
- Bloques de **máximo 4 preguntas** (herramienta de preguntas si existe), cada una con la opción recomendada primero y su evidencia: nodo (nombre + enlace), frecuencia de uso, captura o valor medido.
- Cada respuesta se escribe en la bitácora (`specs/intake/<slug>.intake.md`, sección *Decisiones*) con fecha. Una decisión registrada no se vuelve a preguntar.
- Si el diseñador no sabe o no está, deja el punto en *Pendientes* y sigue con lo que no depende de él.

## F0 · Contexto (una vez por archivo)
1. Lee la bitácora si existe: si ya hay una para este archivo, salta a **Modo incremental**.
2. `figma_get_status`. Sin conexión, pide abrir Figma Desktop, el archivo del enlace y *Plugins → Development → Figma Desktop Bridge*. No sigas sin conexión.
3. Del enlace saca `fileKey` y `node-id`. El archivo del diseñador es **solo lectura** hasta F6.
4. Si `ds.config.json → name` sigue en `"Design System"`, el cliente no está dado de alta: ejecuta antes `ds-onboard`.
5. Pregunta (un bloque):
   - Alcance: ¿qué páginas o frames entran? (lista las páginas del archivo con sus frames de primer nivel).
   - Plataformas y modos: ¿web, mobile, ambas? ¿hay dark mode diseñado o se deriva? (mapea a `ds.config.json → modes`).
   - Archivo del sistema: ¿el mismo archivo (página `figma.componentsPage`) o uno aparte? (recomendado: aparte).
   - ¿Quién aprueba los PR de diseño? (CODEOWNERS).
6. Crea la rama `figma/intake-<slug>` desde `origin/main` y la bitácora copiando `specs/intake/_plantilla.md`.

## F1 · Inventario (solo lectura, sin preguntas)
Para cada frame del alcance:
1. `figma_take_screenshot` (guárdala como evidencia para el PR; no la versiones).
2. Variables y estilos existentes: `figma_get_variables`, `figma_get_styles`, `figma_get_text_styles`.
3. Valores sueltos con frecuencia: colores (fills, strokes, texto), padding, gaps, radios, tamaños de texto, pesos, line-height, sombras, anchos. `figma_audit_design_system` o un `figma_execute` de solo lectura que recorra los nodos y agrupe por valor.
4. Componentes locales e instancias, y **patrones repetidos** sin componente (misma estructura de capas en 3+ lugares).
5. Escribe en la bitácora la tabla *Inventario*: valor → usos → nodo de ejemplo → candidato en el sistema.

## F2 · Primitivos → PR `figma/intake-<slug>-primitivos`
Mapea cada valor medido a `specs/tokens/primitives/*`:
| Medido | Regla |
|---|---|
| Color de marca | Rampa `brand` 50–950 completa en `color.json`; el hex de Figma va en el tono que respete el contraste (`npm run check` decide) |
| Grises, feedback | Rampas `neutral`, `success`, `error`, `amber` (warning, ADR-0006); se ajustan valores, no se renombran pasos |
| Colores de clasificación | Las 7 paletas categóricas (`orange`, `cyan`, `yellow`, `blue`, `teal`, `pink`, `amber`) |
| Espaciado y tamaños | Escala cerrada base 4 de `number.json` (`space.*`, `size.*`, `radius.*`) |
| Tipografía | `typography.json`: familias, tamaños, pesos, line-height, tracking |

- Un valor a ≤ 1 px (o ΔE < 2 en color) de un paso existente: propón **ajustarlo al paso** y pregunta solo si aparece en más de un 20 % de los usos.
- Un valor que no cabe en la escala (p. ej. 18 px, 6 px de radio): pregunta con tres opciones: *ajustar al paso más cercano (recomendado)* · *es un error del diseño* · *nuevo primitivo* (exige ADR con `ds-adr`, como ADR-0006).
- Colores casi duplicados: propón fusionarlos y muestra ambos usos.
- Cierra: `npm run tokens && npm run check`. Si el contraste falla, no relajes el gate: propone un tono alternativo y pregunta.

## F3 · Semánticos → mismo PR o `…-semanticos`
1. Para cada uso de color/espacio en pantalla, propone el semántico por **rol**, con la fórmula `{type}/{element}/{role}-{emphasis}-{state}` (`color.bg.fill-primary-hover`, `color.text.secondary`, `space.inset.md`).
2. Padding → `space.inset.*`, gap vertical → `space.stack.*`, gap horizontal → `space.inline.*` (regla 3, no intercambiables).
3. Pregunta solo los roles dudosos, con la capa de ejemplo: "este gris en el texto de la tabla ¿es `text.secondary` o `text.tertiary`?". Feedback ≠ categoría (regla 4): pregunta siempre si un color de estado se usa para clasificar.
4. Dark / mobile: si no está diseñado, deriva el par desde la rampa y márcalo en el PR como *derivado, pendiente de revisión de diseño*.
5. Semántico nuevo = ADR (`ds-adr`) en el mismo PR. Nunca un semántico con valor crudo.

## F4 · Componentes → un PR por componente (`figma/intake-<slug>-<componente>`)
Para cada componente local o patrón repetido, en orden atom → molecule → organism:
1. **¿Ya existe?** Compara con `specs/components/*.spec.json` (estructura y propósito, no aspecto).
   - Mismo propósito y comportamiento → es una **variante o prop** del existente (minor; `ds-figma-to-specs` para los tokens por variante).
   - Diferente → candidato nuevo: aplica los criterios de `ds-new-component` (3+ contextos, propósito en una frase, nombre por estructura: `Card`, no `ProductCard`).
2. Pregunta (un bloque por componente, con su captura):
   - Propósito en una frase y nombre propuesto.
   - Props y valores (máx. 5 valores visuales por prop) inferidos de las variantes de Figma; confirma defaults.
   - Estados que faltan dibujar (`hover`, `focus-visible`, `disabled`, `error`, `loading`): ¿los dibuja el diseñador o se derivan de los semánticos?
   - Comportamiento y accesibilidad que Figma no expresa (rol ARIA, teclado, qué pasa al hacer clic): van a `specs/requirements/<nombre>.a11y.md`.
3. Sigue `ds-new-component` completo (contrato, requisitos, `generate`, adaptadores de todos los frameworks, pruebas). Solo semánticos.
4. `level`: `atom` (indivisible), `molecule` (combina átomos con un propósito), `organism` (sección reutilizable: cabecera, tabla con filtros, formulario).

## F5 · Pantallas → PR `figma/intake-<slug>-pantallas` (ADR-0007)
1. Si `specs/schema/screen.schema.json` no existe, la capa de pantallas aún no está implementada: deja la pantalla descrita en la bitácora (regiones, componentes, layout) y abre una tarea para el PR de implementación de ADR-0007. No inventes generadores.
2. Si existe: un `specs/screens/<nombre>.screen.json` por frame, compuesto **solo** por instancias de contratos y tokens semánticos de layout (`size.container.*`, `space.*`). Cero estilos propios.
3. Pregunta por pantalla: propósito, el único H1, estados obligatorios (`default`, `empty`, `loading`, `error`) que no estén dibujados, y comportamiento responsive si solo hay un breakpoint.
4. Todo elemento de la pantalla que no sea un componente del sistema es un hallazgo: o se vuelve componente (F4) o queda en *Pendientes*. Nunca se cuela como valor suelto.

## F6 · Devolver a Figma (escritura: confirma antes)
1. Tras el merge de cada PR: `ds-specs-to-figma` (o `ds-figma-bootstrap` la primera vez) en el archivo del sistema.
2. Opcional y con confirmación explícita: copias documentadas de las pantallas con `95-compose-screen.js` (fuente `scripts/figma/compose-screen.figma.js`; edita `args.frame` y `args.pending`). Duplica la pantalla en la página `Pantallas · sistema`, cambia los patrones por instancias del sistema, revincula el resto a variables y text styles locales y deja un panel de documentación al lado. El original no se toca. Antes, `figma_take_screenshot`; después, otra, y muestra ambas. Si el script tarda más de 30 s, ejecútalo en segundo plano y lee el resultado de `pluginData`.
3. Round trip: `npm run roundtrip:tokens` y `npm run roundtrip` en **Diff vacío**.

## Modo incremental (el diseñador agregó cosas)
1. Lee la bitácora: alcance, nodos ya procesados (con su `lastModified` o hash de `91-extract-facts-hashes.js`), decisiones.
2. Vuelve a ejecutar F1 solo sobre frames nuevos o modificados y muestra el diff: valores nuevos, componentes nuevos, pantallas nuevas.
3. Recorre F2–F6 solo con lo nuevo. Lo que el sistema ya resuelve se aplica sin preguntar; lo que contradice una decisión registrada se pregunta mostrando la decisión anterior.
4. Si un cambio toca algo que el contrato o el código también cambiaron: `conflicto` (ADR-0004) → `ds-guardian`, no lo resuelvas.

## Cerrar cada fase
```bash
npm run check && npm test && npm run diff
```
PR con etiqueta `figma` (+ `tokens` o `component`): enlace a los nodos de origen, capturas antes/después, tabla de decisiones de esa fase, pendientes y semver. Actualiza la bitácora en el mismo PR.

## Nunca
- Escribir en Figma, crear repos, hacer push o abrir PR sin confirmarlo con la persona (regla 11).
- Copiar al contrato un hex, px o `raw:` (es una `violacion`), un primitivo dentro de un componente o un token sin ADR.
- Dibujar componentes a mano en Figma: salen del motor determinístico.
- Commitear a `main`, hacer merge o relajar un gate para que un diseño pase.
