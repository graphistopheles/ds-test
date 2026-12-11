# ADR-0017 · Iconos con Lucide

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: decisión de diseño "Integra Lucide" y Figma de la app secundaria)
- Fecha: 2026-12-02
- Estado: Aceptado (2026-12-02)

## 2. Contexto
Las pantallas de la app secundaria usan iconos en casi todos los bloques. El sistema no tiene un componente para ellos: cada adaptador escribe su dibujo. La app secundaria usa `lucide-react` 1.46.0 y varios iconos de Figma ya llevan nombres de Lucide.

## 3. Problema
- No hay una lista única de iconos ni un tamaño común.
- Cambiar un dibujo obliga a buscarlo en cada adaptador.
- Los adaptadores son de varios frameworks: una librería de React no sirve para todos.

## 4. Alternativas
1. **Copiar solo los SVG de Lucide que se usan y generar los datos** (elegida). No suma dependencias y sirve a todos los adaptadores web.
2. Una librería de Lucide por framework. Suma varias dependencias que pueden quedar en versiones distintas.
3. Font Awesome Pro. Es de pago y su licencia limita publicar los SVG.
4. Phosphor. Es gratis y tiene versión rellena, pero obliga a reemplazar los iconos de la app.

## 5. Decisión
- `specs/icons/lucide/*.svg`: copia sin cambios de Lucide 1.46.0, con su licencia.
- `specs/icons/icons.json`: nombre por función → dibujo de Lucide.
- `npm run generate` valida los SVG y escribe `packages/core/src/_icons.js` (un trazo por icono, con el aviso de licencia). Falla si falta un SVG, si sobra uno o si usa una forma no admitida.
- Contrato `Icon` 0.1.0: `name`, `size` (`size.icon.sm|md|lg`) y `label`. El color se hereda.
- El trazo mide 2 en el viewBox de 24, como en Lucide. Es parte del dibujo, no un token.
- `name` es texto en el contrato; el tipo `IconName` y el registro los genera el script. No es un enum: no cambia estilos y no debe crear una variante por icono en Figma.

## 6. Consecuencias
- (+) Un solo lugar para cambiar un dibujo.
- (+) Sin dependencias nuevas.
- (−) Para un icono nuevo hay que copiar su SVG y agregarlo a la lista.
- (−) Lucide no tiene versión rellena ni logos de marcas.
- (−) React Native queda fuera: no incluye SVG.
- (−) Los datos de todos los iconos viajan juntos en un módulo.

## 7. Otras consideraciones
- Los componentes que ya traen su dibujo (Step, ScreenHeader, ListRow y otros) no cambian aquí.
- Figma no cambia aquí.
- Relacionados: ADR-0003 (contrato y generación), ADR-0005 (adaptadores), ADR-0016 (React Native sin SVG).
