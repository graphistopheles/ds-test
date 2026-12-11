// GENERADO desde specs/components/tab.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Enlace a una vista hermana dentro de una sección, que marca cuál es la vista actual. */
export interface TabContract {
  /** Es la vista actual (aria-current="page"). */
  current?: boolean;
  href: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TabContent {
  /** 1 a 3 palabras, sentence case: el nombre de la vista. */
  label: string;
}

export type TabPart = 'root';

export declare const tabMeta: {"name":"Tab","version":"0.1.0","status":"proposed","level":"atom","block":"ds-tab","spec":"specs/components/tab.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabs.a11y.md"],"figma":"Tab"};
export declare const tabDefaults: {"current":false};
export declare const tabParts: readonly TabPart[];
export declare const tabModifiers: readonly string[];
export declare const tabValues: Record<string, readonly string[]>;
export declare const tabSlots: Record<keyof TabContent, { required: boolean; description: string }>;
export declare const tabExamples: readonly Example[];
export declare function tab(props?: Partial<TabContract>): Record<TabPart, string>;
