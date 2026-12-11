---
name: ds-adr
description: Redacta un ADR (decisión de arquitectura) en specs/adr con la plantilla de 7 partes. Usar cuando se crea un token semántico nuevo, una capa o superficie nueva, se cambia una regla de los gates o el equipo toma una decisión que debe quedar escrita.
---

# Nuevo ADR

1. Número siguiente: `ls specs/adr` (formato `NNNN-titulo-en-kebab.md`).
2. Copia `specs/adr/_plantilla.md` y completa las 7 partes: Metadata (autor, fecha absoluta, estado **Propuesto**), Contexto, Problema, Alternativas (al menos 2 reales), Decisión, Consecuencias (+ y −), Otras consideraciones.
3. Sé concreto: nombres de tokens, archivos y comandos. Enlaza los ADR relacionados.
4. Si el ADR introduce tokens o reglas, inclúyelos en el mismo PR para que el CI los valide.
5. PR con etiqueta `tokens`, `component` o `adapter` según corresponda. El estado pasa a **Aceptado** cuando una persona aprueba el PR (no lo cambies tú).
