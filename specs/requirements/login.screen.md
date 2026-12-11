# Login · requisitos de la pantalla

- MUST: un solo H1 ("Iniciar sesión").
- MUST: sin barra de navegación: todavía no hay sesión.
- MUST: la app envuelve los campos en un `<form>` para enviar con Enter.
- MUST: el primer campo usa `autocomplete="username"` (o `email`); la contraseña usa `current-password` y se puede pegar.
- MUST: `empty` es el envío con campos vacíos: cada campo dice qué falta.
- MUST: `error` no dice cuál de los dos datos falló, no culpa a la persona y conserva lo escrito en el primer campo.
- MUST: en `empty` y `error`, el foco va al primer campo con error.
- MUST: `loading` bloquea los campos y un segundo envío; el botón no se ve apagado, para que "Ingresando…" se lea. También anuncia el cambio con `aria-live="polite"`.
