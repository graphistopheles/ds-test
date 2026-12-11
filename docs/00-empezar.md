# Empezar desde cero

1. **Descarga el repo** y guárdalo en una carpeta.
2. **Ábrelo con tu agente** (por ejemplo, Claude Code): abre esa misma carpeta.
3. **Escribe "Empecemos".** El agente te hace una pregunta a la vez.
4. **Responde.** El agente comprueba cada dato antes de seguir:

| Si trabajas en… | Te pregunta | Y comprueba |
|---|---|---|
| Diseño | El enlace de Figma, qué quieres hacer, con qué pantalla empezar, si hay modo oscuro y quién aprueba | Que el enlace sirva y que Figma esté conectado |
| Desarrollo | La carpeta de tu app, con qué está hecha, qué quieres hacer, con qué pantalla empezar, cómo se prueba y quién aprueba | Que la carpeta exista, qué tecnología usa y si tiene cambios sin guardar |

5. **Revisa el plan.** Nada cambia hasta que digas que sí.

Puedes parar y seguir después: las respuestas quedan en `.ds-inicio.json`, solo en tu equipo. Para empezar de nuevo: `node scripts/inicio.mjs --reiniciar`.

Nunca escribas claves en el chat. Para conectar Figma por primera vez, sigue [03-disenador.md](03-disenador.md).
