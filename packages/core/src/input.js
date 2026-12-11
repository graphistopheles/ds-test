// GENERADO desde specs/components/input.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Permite escribir un valor de una línea con etiqueta visible y mensaje de ayuda o error. */
export const inputMeta = {"name":"Input","version":"1.2.1","status":"stable","level":"molecule","block":"ds-input","spec":"specs/components/input.spec.json","requirements":["specs/requirements/general.md","specs/requirements/input.a11y.md"],"figma":"Input"};
export const inputDefaults = {"type":"text","size":"md","invalid":false,"required":false,"disabled":false};
export const inputParts = ["root","label","field","icon","control","helper"];
export const inputModifiers = ["size","invalid"];
export const inputValues = {"size":["sm","md"],"invalid":["true","false"]};
export const inputSlots = {"icon":{"required":false,"description":"Icono decorativo delante del valor (lupa en búsquedas, calendario en fechas)."}};
export const inputExamples = [
  {
    "name": "Email de contacto",
    "props": {
      "label": "Correo de trabajo",
      "name": "email",
      "type": "email",
      "helper": "Te escribiremos solo para esta demo."
    }
  },
  {
    "name": "Error",
    "props": {
      "label": "Correo de trabajo",
      "name": "email",
      "invalid": true,
      "helper": "Escribe un correo con el formato nombre@empresa.com"
    }
  },
  {
    "name": "Búsqueda compacta",
    "props": {
      "label": "Buscar",
      "name": "q",
      "type": "search",
      "size": "sm",
      "placeholder": "Nombre o correo"
    }
  },
  {
    "name": "Fecha",
    "props": {
      "label": "Firma de contrato",
      "name": "firma",
      "type": "date",
      "size": "sm"
    }
  },
  {
    "name": "Contraseña",
    "props": {
      "label": "Contraseña",
      "name": "password",
      "type": "password"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function input(props = {}) {
  return classes('ds-input', inputParts, inputModifiers, inputDefaults, props, inputValues);
}
