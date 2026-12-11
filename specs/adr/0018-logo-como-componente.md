# ADR-0018 · Logo como componente

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: "Convierte el logo en un componente también" y Figma de la app secundaria)
- Fecha: 2026-12-03
- Estado: Aceptado (2026-12-03)

## 2. Contexto
El logo aparece en las pantallas de acceso e inicio. Hasta ahora lo armaba la app con un PNG.

## 3. Problema
- El logo no tenía una sola fuente ni un texto alternativo común.
- Tiene relleno y degradado: no sirve la regla de un trazo de ADR-0017.

## 4. Alternativas
1. **Guardar el SVG y mostrarlo como imagen** (elegida). Un solo archivo, sin dependencias y sin ids repetidos en la página.
2. SVG dentro de cada adaptador. Repite el dibujo y puede repetir los ids del degradado.
3. Tokens para los colores del logo. El logo no debe cambiar con el tema.

## 5. Decisión
- `specs/logo/logo.svg`: dibujo exportado de Figma. Solo se quita el espacio vacío de arriba y abajo (viewBox) y el sufijo de los ids.
- `npm run generate` lo valida y escribe `logoSrc` (imagen `data:`) en `packages/core`.
- El color es parte del dibujo, como el trazo de los iconos en ADR-0017. No es un token.
- Contrato `Logo` 0.1.0: `size` (reusa `size.icon.sm|md`) y `label`.

## 6. Consecuencias
- (+) Un solo lugar para cambiar el logo.
- (−) La app con CSP estricta debe permitir `img-src data:`.
- (−) React Native queda fuera: no incluye SVG.

## 7. Otras consideraciones
- Los logotipos se exceptúan del contraste mínimo (WCAG 1.4.3). El naranja da 2,24:1 sobre blanco.
- Relacionados: ADR-0005, ADR-0007, ADR-0017.
