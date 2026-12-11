---
name: ds-release
description: Prepara y publica una versión del design system (semver calculado desde el diff de specs, CHANGELOG, tag y paquetes en GitHub Packages). Usar cuando piden "saca una versión", "release", "publica los paquetes".
---

# Release

1. `git switch main && git pull`. El CI de `main` debe estar en verde (`gh pr checks` / `gh run list`).
2. Última versión publicada: `git describe --tags --abbrev=0` (si no hay, la primera es `v0.1.0`).
3. `npm run diff -- <último-tag>` → nivel global (MAJOR / MINOR / PATCH) según las reglas de `scripts/spec-diff.mjs`. La versión nueva sube ese nivel. Si hay MAJOR, lista qué rompe y cómo migrar.
4. `npm run coherence` (con Figma medido si hay sesión): no se publica con ✖. Lo que esté en ○ se declara en las notas.
5. Rama `release/vX.Y.Z`: añade la entrada al principio de `specs/CHANGELOG.md` (Agregado / Cambiado / Roto / Migración) a partir del informe del diff. PR y merge (lo hace una persona).
6. Tras el merge, **confirma con la persona** y crea el tag: `git tag vX.Y.Z && git push origin vX.Y.Z`. El workflow `release.yml` corre los gates, fija la versión de `packages/*` y publica `@scope/tokens`, `core`, `css` y `native` en GitHub Packages con una release de GitHub.
7. Avisa a las apps consumidoras: `npm install <scope>/core@X.Y.Z …` y, si cambió un adaptador, que vuelvan a copiarlo (`npm run add:app -- --framework <fw> --target <ruta>`).

## Nunca
- Crear tags o publicar sin confirmación explícita.
- Publicar con gates en rojo o saltarse la clasificación semver.
