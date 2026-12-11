# Guía para diseño

Trabajas en Figma como siempre. Lo que cambia: tus decisiones llegan al código **por pull request**, sin redlines ni tickets, y lo que se aprueba en el repo vuelve a Figma de forma automática.

## 1. Conexión (una vez)
1. **Claude Code**: app de escritorio (pestaña Code) o CLI. Abre la carpeta del repo.
2. **Token de Figma**: Figma → *Settings → Security → Personal access tokens*. Nombre `Figma Console MCP`, scopes: File content (read), File versions (read), Variables (read), Comments (read y write). Cópialo: Figma no lo vuelve a mostrar. **Nunca** lo pegues en un chat ni en un archivo del repo.
3. **MCP** (en una terminal, una vez; reemplaza el token):
   ```bash
   claude mcp add figma-console -s user -e FIGMA_ACCESS_TOKEN=figd_TU_TOKEN -e ENABLE_MCP_APPS=true -- npx -y figma-console-mcp@1.40.9
   ```
   Alternativa sin guardarlo en la configuración de usuario: define `FIGMA_ACCESS_TOKEN` como variable de entorno y aprueba el servidor de `.mcp.json` del proyecto cuando Claude Code lo pida.
4. **Plugin Desktop Bridge**: en Figma Desktop, *Plugins → Development → Import plugin from manifest…* → `~/.figma-console-mcp/plugin/manifest.json` (el MCP lo crea al arrancar la primera vez).
5. Cada sesión: abre el archivo del sistema y ejecuta *Plugins → Development → Figma Desktop Bridge*. Claude comprueba la conexión antes de leer o escribir.
6. Comprueba con `npm run doctor` (sección Figma) o pidiéndole a Claude "¿estás conectado a Figma?".

## 2. Convenciones del archivo
Las crea `/ds-figma-bootstrap`; respétalas para que el round trip funcione.

| Elemento | Convención |
|---|---|
| Colección `Primitives` | Modo `Value`, oculta al publicar, sin scopes. **No** la uses en diseños |
| Colección `Semantic` | Modos `Light` y `Dark`; scopes por grupo (fills, text, stroke, gap, radius…); code syntax `var(--…)` |
| Colección `Typography` | Modos `Desktop` y `Mobile` |
| Text styles | `Display/Display 1…3`, `Heading/H1…H6`, `Label/Label 1…3`, `Body/Body 1…5`, `Caption/Caption 1…2` |
| Effect styles | `Elevation/raised`, `Elevation/floating`, `Elevation/overlay` |
| Página de componentes | `ds.config.json → figma.componentsPage` (por defecto `Componentes`) |
| Component set | Nombre = `name` del contrato (`Button`) |
| Propiedades de variante | = props del contrato (`variant=primary, size=md, state=hover`) |
| Capas | = partes de `anatomy` (`root`, `label`, `icon`) |
| Partes opcionales | Propiedad BOOLEAN `show-<parte>` |
| Valores | Siempre variables **Semantic** (fills, strokes, padding, gap, radio, alto). Un valor suelto aparece como `raw:` y se rechaza |

Figma no puede expresar comportamiento, accesibilidad, `z-index`, transiciones ni cursor: viven en `specs/requirements/` y en el contrato.

## 3. Flujos
### Pasar al sistema un archivo de producto
Si tu archivo aún no sigue estas convenciones (pantallas con colores y medidas sueltas, componentes locales), usa el prompt de [08-prompt-disenador.md](08-prompt-disenador.md) con `/ds-figma-intake` y el enlace. El agente mide, te pregunta por fases y abre un PR por fase.

### Cambiar un color de marca o un token
1. Edita la variable en `Primitives` (p. ej. `brand/500`) o el alias en `Semantic`.
2. Pide: `/ds-figma-to-specs` ("cambié brand/500").
3. Claude mide con extractores, clasifica (`figma-adelantado`), aplica el cambio al JSON, corre el gate de contraste y abre un PR `figma/<tema>` con el semver (`patch`).
4. Si el contraste falla, el PR no se abre y te explica qué combinación no alcanza.

### Cambiar el token de una variante o un estado
Edita la variable ligada en la capa (p. ej. el fill de `Button / variant=primary, state=hover`) → `/ds-figma-to-specs`. El extractor `drill` dice exactamente qué token cambió.

### Proponer una variante o un componente
Variante nueva de una prop existente = `minor`. Componente nuevo: `/ds-new-component` (Claude te pedirá propósito, 3+ contextos de uso y anatomía).

### Traer lo aprobado a Figma
Tras el merge: `/ds-specs-to-figma`. Regenera las variables y los component sets afectados (avisará si hay instancias que pueden perder overrides).

### ¿Estamos alineados?
`/ds-guardian` mide variables y componentes de Figma, contrato y código. Si diseño y desarrollo cambiaron lo mismo de forma distinta, no elige: abre `needs-decision` con los tres valores.

## 4. Lo que el sistema no te dejará hacer (y por qué)
| Intento | Resultado |
|---|---|
| Un semántico con valor crudo (hex en `Semantic`) | Error de Figma: los semánticos son alias |
| Un componente con un primitivo ligado | Se rechaza: los componentes solo usan semánticos |
| Un color que no pasa 4.5:1 | El gate de contraste bloquea el PR |
| Cambiar Figma y no sincronizar | El cambio "no existe" hasta su PR; `ds-guardian` lo marca como `figma-adelantado` |

## 5. Sin MCP (respaldo)
`npm run figma:payload` genera scripts autocontenidos en `scripts/figma/.payload/`. Un desarrollador puede ejecutarlos en orden con cualquier plugin de consola (p. ej. Scripter) y guardar las salidas de los extractores donde indica su `README.md`.
