// GENERADO desde specs/components/button.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Dispara una acción o navega a un destino con una etiqueta de verbo clara. */
export interface ButtonContract {
  /** Jerarquía visual. Un solo primary por vista. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  /** md cumple el mínimo táctil de 44px. sm (36px) solo en densidad alta de escritorio: cabeceras y filas de tabla. */
  size?: 'sm' | 'md' | 'lg';
  /** Con variant primary, usa el color de marca en vez del CTA neutro. Solo con primary. */
  brand?: boolean;
  disabled?: boolean;
  /** Si existe, se renderiza como <a>. Un enlace nunca se deshabilita. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ButtonContent {
  /** Verbo en sentence case, sin punto final. */
  label: string;
  /** Icono opcional a la derecha. */
  icon?: string;
}

export type ButtonPart = 'root' | 'label' | 'icon';

export declare const buttonMeta: {"name":"Button","version":"1.1.0","status":"stable","level":"atom","block":"ds-button","spec":"specs/components/button.spec.json","requirements":["specs/requirements/general.md","specs/requirements/button.a11y.md"],"figma":"Button"};
export declare const buttonDefaults: {"variant":"primary","size":"md","brand":false,"disabled":false,"type":"button"};
export declare const buttonParts: readonly ButtonPart[];
export declare const buttonModifiers: readonly string[];
export declare const buttonValues: Record<string, readonly string[]>;
export declare const buttonSlots: Record<keyof ButtonContent, { required: boolean; description: string }>;
export declare const buttonExamples: readonly Example[];
export declare function button(props?: Partial<ButtonContract>): Record<ButtonPart, string>;
