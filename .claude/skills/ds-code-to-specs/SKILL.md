---
name: ds-code-to-specs
description: Detecta decisiones de diseño tomadas en código (apps y capa "extensions") y las propone como cambios al contrato o a los requisitos. Usar tras iterar una app, cuando el lint de consumo marca un caso sin token o cuando ds-guardian reporta "codigo-adelantado".
---

# Código → specs

1. Revisa las apps (`apps/*/src`, `apps/*/App.tsx`) y las clases o estilos extra pasados a componentes del sistema (`className`, `class`, `dsClass`, `style`). `npm run coherence` ya lista las extensiones repetidas.
2. Clasifica cada hallazgo:
   - Patrón repetido en 3+ lugares → candidato a componente (`ds-new-component`) o a variante.
   - Estilo aplicado a un componente del sistema → candidato a variante o prop (sube `minor`).
   - Valor sin token semántico (lo marca `npm run lint:consumption`) → propón el semántico; si cambia la arquitectura, ADR (`ds-adr`).
   - Comportamiento o accesibilidad → requisito MUST/SHOULD en `specs/requirements/<componente>.a11y.md` y su prueba en `tests/`.
3. Aplica los cambios en `/specs`, `npm run check`, `npm test`, `npm run diff`, sube versiones y abre un PR con etiqueta `component` o `tokens`.
4. No quites la extensión de la app en el mismo PR si el cambio de contrato aún no se aprobó.
5. Después del merge, `ds-specs-to-figma` para que Figma lo refleje.
