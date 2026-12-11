# ADR-0007 · Intake de archivos de Figma de producto y capa de pantallas

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code)
- Fecha: 2026-10-26
- Estado: Aceptado (2026-12-02)

## 2. Contexto
Los bordes con Figma (`ds-figma-bootstrap`, `ds-figma-to-specs`, `ds-specs-to-figma`) suponen un archivo que **ya** sigue las convenciones del sistema: colecciones `Primitives`/`Semantic`/`Typography`, component sets con el nombre del contrato y capas ligadas a variables. Los diseñadores llegan con archivos de producto: pantallas con valores sueltos, componentes locales y patrones repetidos sin componente.

Además, el contrato termina en el componente (`level`: `atom`, `molecule`, `organism`). No hay dónde describir una pantalla como composición de componentes, ni sus estados (`empty`, `loading`, `error`).

## 3. Problema
- Pasar un archivo de producto al sistema exige decisiones de diseño (qué rol cumple un gris, si 18 px es intención o error) que un extractor no puede tomar y que hoy no quedan escritas: se vuelven a preguntar en cada sesión.
- Sin una capa de pantallas, todo lo que está por encima de un organismo vive fuera del contrato y escapa a los gates (tokens, contraste, a11y, semver).

## 4. Alternativas
**Decisiones del intake**
1. **Bitácora versionada por archivo en `specs/intake/<slug>.intake.md`** (elegida): alcance, inventario, decisiones y pendientes; se revisa en el mismo PR que aplica los cambios.
2. Decisiones solo en la descripción de los PR. No se pueden leer en la siguiente sesión sin recorrer el historial.
3. Comentarios en Figma. Se pierden al reorganizar el archivo y no los ve el CI.

**Pantallas**
1. **Contrato de pantalla `specs/screens/<nombre>.screen.json`** (elegida): composición de instancias de contratos existentes, layout con tokens semánticos, estados obligatorios y requisitos propios. Ninguna pantalla define estilos.
2. Pantallas como `organism` dentro de `specs/components`. Mezcla piezas reutilizables con páginas únicas y les impone los criterios de componente (3+ contextos).
3. Pantallas solo en `apps/*`. Quedan fuera del contrato: Figma no puede compararse con nada.

## 5. Decisión
- Nueva skill `ds-figma-intake`: entrevista por fases (contexto, inventario, primitivos, semánticos, componentes, pantallas, devolución a Figma) y modo incremental. Cada fase es un PR.
- Nueva carpeta de fuente `specs/intake/` con la plantilla `_plantilla.md`. Se edita a mano, vía PR.
- Capa de pantallas, forma propuesta (el esquema exacto llega en el PR de implementación):

  ```json
  {
    "$schema": "../schema/screen.schema.json",
    "name": "Finanzas",
    "version": "0.1.0",
    "status": "proposed",
    "purpose": "Resume ingresos, gastos y alertas del mes para decidir pagos.",
    "figma": { "frame": "Finanzas", "nodeId": null },
    "layout": { "container": "size.container.xl", "padding": "space.inset.lg", "gap": "space.stack.lg" },
    "regions": {
      "header": [{ "component": "Card", "props": { "padding": "md" }, "content": { "title": "Resumen" } }],
      "main": []
    },
    "states": ["default", "empty", "loading", "error"],
    "requirements": ["requirements/general.md", "requirements/finanzas.screen.md"]
  }
  ```

- Forma implementada (2026-12-02, `specs/schema/screen.schema.json`): `states` guarda las regiones de cada estado. Además de componentes hay dos nodos: `layout` (`row` o `stack`, con un gap semántico) y `app` (pieza que arma la app, con su motivo). `title` es el H1 y `differences` anota lo que no coincide con Figma. Falta el motor que dibuje pantallas en Figma y la comparación automática.
- Reglas de la capa: una pantalla solo instancia contratos de `specs/components` y solo usa tokens semánticos de layout (`size.container.*`, `space.inset.*`, `space.stack.*`, `space.inline.*`); un H1 por pantalla; los cuatro estados son obligatorios.
- Semver de pantallas: quitar una región o un estado → major; agregar región o instancia → minor; cambiar token de layout o props de una instancia → patch.

## 6. Consecuencias
- (+) Las decisiones de diseño se toman una vez y quedan revisables; el modo incremental solo pregunta por lo nuevo.
- (+) Todo lo que hay en una pantalla pasa por los gates: si un elemento no es componente, aparece como hallazgo.
- (−) Implementar la capa exige trabajo de desarrollo: `specs/schema/screen.schema.json`, validación en `validate-specs`, clasificación en `spec-diff`, render en el playground y un motor de Figma para pantallas. Hasta entonces, `ds-figma-intake` describe las pantallas en la bitácora y no genera nada.
- (−) Las columnas de grilla y los breakpoints de layout no tienen tokens: se resolverán en un ADR posterior cuando la primera pantalla los necesite.

## 7. Otras consideraciones
- Relacionados: ADR-0001 (hub de specs), ADR-0002 (capas y modos), ADR-0003 (contrato y generación), ADR-0004 (precedencia), ADR-0006 (primer caso real: pantalla Finanzas).
- `level` de componentes no cambia: `organism` sigue siendo la sección reutilizable; la pantalla es una capa aparte.
