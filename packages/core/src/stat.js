// GENERADO desde specs/components/stat.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra una cifra clave con su etiqueta para leerla de un vistazo y compararla con otras. */
export const statMeta = {"name":"Stat","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-stat","spec":"specs/components/stat.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stat.a11y.md"],"figma":"Stat"};
export const statDefaults = {"size":"md","highlight":"none","trend":"neutral"};
export const statParts = ["root","label","value","total","caption"];
export const statModifiers = ["size","highlight","trend"];
export const statValues = {"size":["md","lg"],"highlight":["none","brand","warning"],"trend":["neutral","positive","negative"]};
export const statSlots = {"label":{"required":true,"description":"Qué mide, en 1 a 4 palabras. Se muestra en mayúsculas por estilo, se escribe en sentence case."},"value":{"required":true,"description":"La cifra con su unidad o signo (\"$ 1.240.000\", \"+ $ 32.000\")."},"total":{"required":false,"description":"Referencia de la cifra (\"/ 12\")."},"caption":{"required":false,"description":"De dónde sale la cifra, en una línea."}};
export const statExamples = [
  {
    "name": "Resumen",
    "props": {
      "size": "md"
    },
    "content": {
      "label": "Aprobadas",
      "value": "12",
      "total": "/ 18"
    }
  },
  {
    "name": "Resultado principal",
    "props": {
      "size": "lg",
      "highlight": "brand",
      "trend": "positive"
    },
    "content": {
      "label": "= Líquido a pagar",
      "value": "+ $ 1.240.000",
      "caption": "A transferir a los Movers"
    }
  },
  {
    "name": "Requiere atención",
    "props": {
      "highlight": "warning"
    },
    "content": {
      "label": "Aprobadas sin factura",
      "value": "3"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function stat(props = {}) {
  return classes('ds-stat', statParts, statModifiers, statDefaults, props, statValues);
}
