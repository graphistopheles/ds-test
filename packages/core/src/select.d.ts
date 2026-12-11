// GENERADO desde specs/components/select.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Permite elegir un valor de una lista cerrada con etiqueta visible y mensaje de ayuda o error. */
export interface SelectContract {
  /** Siempre visible. */
  label: string;
  name: string;
  /** md cumple el mínimo táctil de 44px. sm (36px) solo en densidad alta de escritorio: filtros y formularios de back-office. */
  size?: 'sm' | 'md';
  /** Ayuda o, si invalid, el mensaje de error (nunca culpabiliza al usuario). */
  helper?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SelectContent {
  /** Opciones de la lista (<option>). Selección única: la multiselección es otro componente. */
  options: string;
}

export type SelectPart = 'root' | 'label' | 'field' | 'control' | 'chevron' | 'helper';

export declare const selectMeta: {"name":"Select","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-select","spec":"specs/components/select.spec.json","requirements":["specs/requirements/general.md","specs/requirements/select.a11y.md"],"figma":"Select"};
export declare const selectDefaults: {"size":"md","invalid":false,"required":false,"disabled":false};
export declare const selectParts: readonly SelectPart[];
export declare const selectModifiers: readonly string[];
export declare const selectValues: Record<string, readonly string[]>;
export declare const selectSlots: Record<keyof SelectContent, { required: boolean; description: string }>;
export declare const selectExamples: readonly Example[];
export declare function select(props?: Partial<SelectContract>): Record<SelectPart, string>;
