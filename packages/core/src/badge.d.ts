// GENERADO desde specs/components/badge.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Etiqueta breve y no interactiva que comunica estado (feedback) o clasificación (categoría). */
export interface BadgeContract {
  /** success/error significan correcto/incorrecto; warning, que algo requiere atención; info, un proceso en curso o rehecho. Para clasificar usa category: nunca el rojo de error para decorar. brand destaca algo propio de la marca, sin significado de estado. */
  tone?: 'neutral' | 'success' | 'warning' | 'info' | 'error' | 'category' | 'brand';
  /** Solo aplica con tone=category. */
  category?: 'orange' | 'cyan' | 'yellow' | 'blue' | 'teal' | 'amber' | 'pink';
  /** warning e info solo existen en subtle: con solid se muestran igual que subtle (ADR-0006, ADR-0009). */
  emphasis?: 'subtle' | 'solid';
  /** Punto de estado delante del texto. Decorativo: el texto sigue siendo autoexplicativo. */
  dot?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface BadgeContent {
  /** 1 a 3 palabras, sentence case. */
  label: string;
}

export type BadgePart = 'root' | 'indicator';

export declare const badgeMeta: {"name":"Badge","version":"1.2.0","status":"stable","level":"atom","block":"ds-badge","spec":"specs/components/badge.spec.json","requirements":["specs/requirements/general.md","specs/requirements/badge.a11y.md"],"figma":"Badge"};
export declare const badgeDefaults: {"tone":"neutral","category":"orange","emphasis":"subtle","dot":false};
export declare const badgeParts: readonly BadgePart[];
export declare const badgeModifiers: readonly string[];
export declare const badgeValues: Record<string, readonly string[]>;
export declare const badgeSlots: Record<keyof BadgeContent, { required: boolean; description: string }>;
export declare const badgeExamples: readonly Example[];
export declare function badge(props?: Partial<BadgeContract>): Record<BadgePart, string>;
