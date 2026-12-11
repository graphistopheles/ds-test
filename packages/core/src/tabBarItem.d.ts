// GENERADO desde specs/components/tabbaritem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Enlace a una sección principal de la app móvil que marca la sección actual. */
export interface TabBarItemContract {
  /** Es la sección actual (aria-current="page"). */
  current?: boolean;
  href: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TabBarItemContent {
  /** Icono decorativo de 24px que usa currentColor. Lo entrega la app. */
  icon?: string;
  /** Una palabra, sentence case. */
  label: string;
}

export type TabBarItemPart = 'root' | 'icon' | 'label';

export declare const tabBarItemMeta: {"name":"TabBarItem","version":"1.0.0","status":"stable","level":"atom","block":"ds-tab-bar-item","spec":"specs/components/tabbaritem.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabbar.a11y.md"],"figma":"TabBarItem"};
export declare const tabBarItemDefaults: {"current":false};
export declare const tabBarItemParts: readonly TabBarItemPart[];
export declare const tabBarItemModifiers: readonly string[];
export declare const tabBarItemValues: Record<string, readonly string[]>;
export declare const tabBarItemSlots: Record<keyof TabBarItemContent, { required: boolean; description: string }>;
export declare const tabBarItemExamples: readonly Example[];
export declare function tabBarItem(props?: Partial<TabBarItemContract>): Record<TabBarItemPart, string>;
