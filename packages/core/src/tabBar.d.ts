// GENERADO desde specs/components/tabbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Navega entre las secciones principales de una app móvil desde el borde inferior. */
export interface TabBarContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TabBarContent {
  /** 3 a 5 secciones: [{ label, href, icon, current }]. Exactamente una con current. */
  items: string;
}

export type TabBarPart = 'root';

export declare const tabBarMeta: {"name":"TabBar","version":"1.0.0","status":"stable","level":"organism","block":"ds-tab-bar","spec":"specs/components/tabbar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabbar.a11y.md"],"figma":"TabBar"};
export declare const tabBarDefaults: {};
export declare const tabBarParts: readonly TabBarPart[];
export declare const tabBarModifiers: readonly string[];
export declare const tabBarValues: Record<string, readonly string[]>;
export declare const tabBarSlots: Record<keyof TabBarContent, { required: boolean; description: string }>;
export declare const tabBarExamples: readonly Example[];
export declare function tabBar(props?: Partial<TabBarContract>): Record<TabBarPart, string>;
