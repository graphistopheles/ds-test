# Prompt para diseño: de tu Figma al sistema

Copia el bloque que corresponda, reemplaza lo que está entre `<…>` y pégalo en Claude Code con este repo abierto. Antes, ten Figma Desktop abierto en tu archivo con el plugin **Desktop Bridge** corriendo (conexión: [03-disenador.md §1](03-disenador.md#1-conexión-una-vez)).

El agente sigue la skill `ds-figma-intake`: mide tu archivo, te pregunta solo lo que no puede medir (en bloques de hasta 4 preguntas, con una opción recomendada) y entrega cada fase como un pull request. Tus respuestas quedan en `specs/intake/<archivo>.intake.md`, así que la próxima vez no te las vuelve a preguntar.

## 1. Primera vez con un archivo

```text
/ds-figma-intake

Soy diseñador/a. Quiero pasar este archivo de Figma al design system del repo:
<enlace de Figma>

Alcance: <páginas o frames que entran, o "todo el archivo">
Plataformas: <web | mobile | ambas>. Dark mode: <diseñado | derivarlo | no aplica>

Cómo quiero que trabajes:
1. Lee AGENTS.md y aplica sus reglas de forma estricta. Si algo de mi diseño no cabe en ellas, no lo fuerces ni lo copies como valor suelto: pregúntame y, si hace falta una regla nueva, propón un ADR con la nomenclatura existente.
2. Antes de preguntarme, mide: variables, estilos, valores sueltos con su frecuencia, componentes locales y patrones repetidos. Muéstrame la evidencia (nodo, captura, número de usos) en cada pregunta.
3. Avanza por fases y no saltes ninguna: primitivos → semánticos → componentes (de átomos a organismos) → pantallas → devolver a Figma.
4. Cada fase termina en un PR propio con capturas, decisiones y semver. No escribas en Figma, no hagas push ni abras PR sin confirmarlo conmigo.
5. Si un gate falla (contraste, capas, lint), explícame qué combinación falla y propón alternativas; nunca relajes el gate.

Empieza por el contexto y el inventario, y dime qué encontraste antes de tocar ningún archivo.
```

## 2. Agregué cosas al archivo

```text
/ds-figma-intake

Agregué o cambié cosas en <enlace de Figma>: <qué: "pantalla Pagos", "nueva variante del botón", "todo lo de la página Onboarding">.
Usa la bitácora de intake existente: compara contra lo ya procesado, muéstrame el diff y pregúntame solo por lo nuevo o por lo que contradiga una decisión anterior.
```

## 3. Solo una pieza

```text
/ds-figma-intake

Solo este nodo: <enlace de Figma con node-id>. Dime si es una variante de un componente existente, un componente nuevo o una pantalla, y sigue la fase que corresponda.
```

## Qué te va a preguntar (y qué no)

| Fase | Te pregunta | Lo resuelve solo |
|---|---|---|
| Contexto | Alcance, plataformas y modos, archivo del sistema aparte o no, quién aprueba | Si el cliente ya está dado de alta (`ds.config.json`) |
| Inventario | Nada | Capturas, variables, estilos, valores sueltos y repeticiones |
| Primitivos | Valores fuera de escala: ¿ajustar, error de diseño o primitivo nuevo (ADR)? | Valores a ≤ 1 px o casi idénticos a un paso existente |
| Semánticos | Roles dudosos ("¿este gris es `text.secondary` o `text.tertiary`?"), estados usados como categoría | Padding/gap → `inset`/`stack`/`inline`; contraste en cada tema |
| Componentes | Propósito, nombre, props y defaults, estados sin dibujar, comportamiento y accesibilidad | Si ya existe como contrato y es solo una variante |
| Pantallas | Propósito, el H1, estados `empty` / `loading` / `error` que falten, responsive | Qué componentes y tokens de layout usa |
| Devolver a Figma | Permiso para escribir y para re-vincular tus capas | Round trip de variables y componentes |

## Hasta dónde llega hoy
- Tokens y componentes: completo (contrato, código para todos los frameworks, Figma).
- Pantallas: la capa está propuesta en [ADR-0007](../specs/adr/0007-intake-de-figma-y-capa-de-pantallas.md). Mientras no se implemente su esquema y su generador, el agente describe cada pantalla en la bitácora (regiones, componentes, estados) y convierte en componentes lo que falte; no genera código de pantalla.
