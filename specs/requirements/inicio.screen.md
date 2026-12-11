# Inicio · requisitos de la pantalla

- MUST: un solo H1 ("Inicio"). Si el diseño no muestra título, queda solo para lectores de pantalla.
- MUST: los cuatro estados (`default`, `empty`, `loading`, `error`) muestran la barra de navegación.
- MUST: `loading` anuncia el cambio con `aria-live="polite"`.
- MUST: `error` dice qué hacer y ofrece reintentar, sin culpar a la persona. No usa Notice. Si aparece después de cargar, la app lo anuncia con `role="alert"`.
- MUST: cada gráfico muestra todos sus valores en texto visible (ADR-0016). Lo cumple la app, que es quien lo dibuja.
