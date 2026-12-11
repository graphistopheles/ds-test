// GENERADO desde specs/components/input.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Permite escribir un valor de una línea con etiqueta visible y mensaje de ayuda o error. */
export interface InputContract {
  /** Siempre visible. El placeholder no reemplaza al label. */
  label: string;
  name: string;
  /** date y number son nativos: el navegador pone el calendario, el formato local y el teclado numérico. password oculta lo escrito; sin botón para mostrarlo por ahora. */
  type?: 'text' | 'email' | 'url' | 'search' | 'date' | 'number' | 'password';
  /** md cumple el mínimo táctil de 44px. sm (36px) solo en densidad alta de escritorio: filtros y formularios de back-office. */
  size?: 'sm' | 'md';
  placeholder?: string;
  /** Ayuda o, si invalid, el mensaje de error (nunca culpabiliza al usuario). */
  helper?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface InputContent {
  /** Icono decorativo delante del valor (lupa en búsquedas, calendario en fechas). */
  icon?: string;
}

export type InputPart = 'root' | 'label' | 'field' | 'icon' | 'control' | 'helper';

export declare const inputMeta: {"name":"Input","version":"1.2.1","status":"stable","level":"molecule","block":"ds-input","spec":"specs/components/input.spec.json","requirements":["specs/requirements/general.md","specs/requirements/input.a11y.md"],"figma":"Input"};
export declare const inputDefaults: {"type":"text","size":"md","invalid":false,"required":false,"disabled":false};
export declare const inputParts: readonly InputPart[];
export declare const inputModifiers: readonly string[];
export declare const inputValues: Record<string, readonly string[]>;
export declare const inputSlots: Record<keyof InputContent, { required: boolean; description: string }>;
export declare const inputExamples: readonly Example[];
export declare function input(props?: Partial<InputContract>): Record<InputPart, string>;
