# Stepper · accesibilidad y contenido

- MUST: es una lista ordenada con nombre ("Estado de la solicitud"). No es navegación: los pasos no son enlaces ni botones.
- MUST: el paso en curso lleva `aria-current="step"`.
- MUST: el estado no depende solo del color: el hecho lleva una marca y cada paso dice su estado en texto para lectores de pantalla.
- MUST: las marcas y líneas son decorativas (`aria-hidden`).
- SHOULD: entre tres y cinco pasos, de una o dos palabras.
