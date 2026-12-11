# GitHub y agentes

## Configuración del repositorio
`npm run github:setup` hace lo siguiente con `gh` (pregunta antes de cada paso):

| Paso | Detalle | Manual |
|---|---|---|
| Etiquetas | `needs-decision`, `figma`, `tokens`, `component`, `a11y`, `breaking`, `guardian`, `adapter` | *Issues → Labels* |
| Pages | Origen GitHub Actions | *Settings → Pages* |
| Protección de `main` | PR obligatorio, checks `verify` (ci.yml) y `coherence`, sin force push. `--reviews 1` exige una aprobación; `--code-owners`, la de CODEOWNERS | *Settings → Branches* |

Además:
- **CODEOWNERS**: descomenta y pon equipos reales (diseño aprueba `specs/tokens`; diseño + desarrollo, contratos y ADR).
- **Secretos** (*Settings → Secrets and variables → Actions*): `ANTHROPIC_API_KEY` solo si usas `claude.yml`. `GITHUB_TOKEN` es automático (Pages, Packages, comentarios).
- **Permisos de Actions**: *Settings → Actions → General → Workflow permissions*: "Read and write" si `release.yml` falla al crear la release.

## Workflows
| Archivo | Disparador | Jobs/pasos clave |
|---|---|---|
| `ci.yml` | PR, push a main | `verify`: código generado versionado = specs (`git status` tras `npm ci`), tokens, validate, lint, tests, build de los workspaces, semver comentado. `adapters` (matriz de 7 frameworks): `verify-adapters.mjs` compila cada adaptador y pasa axe al HTML estático |
| `coherence.yml` | PR, manual | `npm run coherence -- --ci --base origin/<base>`, comenta `coherence-report.md` |
| `pages.yml` | push a main, manual | Build de `pagesApp` con `BASE_PATH` y despliegue |
| `release.yml` | tag `v*.*.*` | Comprueba que el tag está en `main`, gates, versión = tag, `npm publish` de los 4 paquetes (`--tag next` si es prerelease), release con notas generadas |
| `claude.yml` | `@claude` en comentarios; etiqueta `guardian` en un PR | Claude Code Action: responde o corre `ds-guardian` |

## Seguridad de los workflows
- Las actions están fijadas por **SHA** (con la versión en un comentario). `.github/dependabot.yml` propone actualizaciones semanales de actions y dependencias npm.
- Los comentarios en el PR (`spec-diff`, `coherence`) usan `continue-on-error`: en PRs desde forks el `GITHUB_TOKEN` es de solo lectura y el comentario fallaría sin tumbar el check.
- `claude.yml` solo responde a `@claude` de OWNER, MEMBER o COLLABORATOR; la etiqueta `guardian` solo la puede poner quien tiene escritura.
- `release.yml` usa `concurrency` y rechaza tags que no estén en `main`.
- El MCP de Figma está fijado a una versión (`figma-console-mcp@1.40.9`): actualízala a propósito, no con `@latest` (recibe tu token de Figma).

## Automatización desde el lado del diseñador
```
Figma (cambio) ──/ds-figma-to-specs──▶ rama figma/<tema> ──PR──▶ CI (gates + semver + coherencia)
                                                               └─▶ revisión (CODEOWNERS) ──merge──▶ Pages
main (aprobado) ──/ds-specs-to-figma──▶ Figma actualizado ──roundtrip──▶ diff vacío
```
- Plantilla de issue **Cambio de diseño**: enlace al nodo + qué cambia. Un agente puede tomarla (`@claude implementa este cambio con ds-figma-to-specs` requiere sesión de Figma: en GitHub, Claude no ve Figma; úsala para cambios de contrato que no necesiten leer Figma).
- El diseñador no necesita git: Claude crea la rama, el commit y el PR con `gh`.

## Automatización desde el lado del desarrollador
```
rama ──▶ cambio en specs/ o apps/ ──▶ npm run check && npm test ──▶ PR ──▶ CI ──▶ merge ──▶ Pages / tag ──▶ Packages
```
- `@claude` en un PR: "@claude el CI falla en contraste, propón un fix" o "@claude añade la variante size=xl al Button según ds-new-component".
- Etiqueta `guardian` en un PR: Claude corre `ds-guardian` en modo CI y comenta el resultado.
- Ejecución programada (opcional): con `/schedule` en Claude Code puedes crear una rutina semanal que corra `ds-guardian` y abra un issue si hay deriva.

## MCP
`.mcp.json` declara dos servidores de proyecto (Claude Code pide aprobarlos la primera vez):

| Servidor | Uso | Requisito |
|---|---|---|
| `figma-console` | Lectura y escritura (variables, componentes, extractores) vía plugin Desktop Bridge | `FIGMA_ACCESS_TOKEN` en el entorno, o registrado a nivel usuario con `claude mcp add` |
| `figma-dev-mode` | Lectura de contexto de diseño (Dev Mode MCP de Figma) | Figma Desktop con "Enable Dev Mode MCP server" |

Si ya registraste `figma-console` a nivel usuario, puedes ignorar el de proyecto.

## Permisos de Claude Code
`.claude/settings.json` permite sin preguntar los comandos de solo lectura y los gates (`npm run check`, `npm test`, `git status`, `gh pr view`…) y bloquea `git push --force` y la lectura de `.env`. Todo lo demás (push, crear repos, tags, escribir en Figma) pide confirmación.

## Modelos y costos
| Uso | Modelo recomendado |
|---|---|
| Montar o extender la infraestructura (scripts, motor de Figma, adaptadores) | Claude Opus |
| Operación diaria: sincronizar Figma, revisar PRs, `claude.yml` | Claude Sonnet |
| Tareas mecánicas en lote (clasificar issues, resumir informes) | Claude Haiku |
`claude.yml` usa Sonnet por defecto (`claude_args: --model …`). Revisa precios y planes vigentes en claude.com/pricing antes de presupuestar.
