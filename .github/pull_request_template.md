## Qué cambia
<!-- Token, contrato de componente, requisito, ADR, adaptador, app… -->

## Origen de la intención
- [ ] Figma (enlace al nodo):
- [ ] Código / prototipo (app o adaptador):
- [ ] Requisito o ADR:

## Checklist
- [ ] `npm run check` y `npm test` pasan en local.
- [ ] Los cambios de specs suben la `version` del componente según semver (`npm run diff`; el CI lo verifica).
- [ ] Si se creó un semántico nuevo o cambió la arquitectura, hay ADR en `specs/adr/`.
- [ ] Figma quedó sincronizado (`npm run roundtrip` / `roundtrip:tokens` en ✔) o se abrió la tarea del borde specs → Figma.
- [ ] Los adaptadores afectados (React, Vue, Angular, React Native, HTML) siguen cumpliendo los requisitos MUST.
