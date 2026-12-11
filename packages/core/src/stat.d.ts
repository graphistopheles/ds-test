// GENERADO desde specs/components/stat.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra una cifra clave con su etiqueta para leerla de un vistazo y compararla con otras. */
export interface StatContract {
  /** md: cifra de 20px (resúmenes en fila). lg: cifra de 24px (el resultado principal de la vista). */
  size?: 'md' | 'lg';
  /** brand: el resultado al que conduce la vista (un solo destacado por grupo). warning: una cifra que requiere atención. */
  highlight?: 'none' | 'brand' | 'warning';
  /** Sentido de la cifra (superávit, déficit). Siempre acompañado del signo o la palabra: el color no es la única señal (ADR-0011). */
  trend?: 'neutral' | 'positive' | 'negative';
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface StatContent {
  /** Qué mide, en 1 a 4 palabras. Se muestra en mayúsculas por estilo, se escribe en sentence case. */
  label: string;
  /** La cifra con su unidad o signo ("$ 1.240.000", "+ $ 32.000"). */
  value: string;
  /** Referencia de la cifra ("/ 12"). */
  total?: string;
  /** De dónde sale la cifra, en una línea. */
  caption?: string;
}

export type StatPart = 'root' | 'label' | 'value' | 'total' | 'caption';

export declare const statMeta: {"name":"Stat","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-stat","spec":"specs/components/stat.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stat.a11y.md"],"figma":"Stat"};
export declare const statDefaults: {"size":"md","highlight":"none","trend":"neutral"};
export declare const statParts: readonly StatPart[];
export declare const statModifiers: readonly string[];
export declare const statValues: Record<string, readonly string[]>;
export declare const statSlots: Record<keyof StatContent, { required: boolean; description: string }>;
export declare const statExamples: readonly Example[];
export declare function stat(props?: Partial<StatContract>): Record<StatPart, string>;
