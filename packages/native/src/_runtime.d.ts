// GENERADO desde ds.config.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
export type StyleObject = Record<string, any>;
export interface PartStyle { view: StyleObject; text: StyleObject }
export interface Interaction { pressed?: boolean; hovered?: boolean; focused?: boolean; disabled?: boolean; invalid?: boolean; checked?: boolean }
export type ThemeName = 'light' | 'dark';
export declare function resolveNative(spec: unknown, props?: Record<string, unknown>, interaction?: Interaction, theme?: ThemeName | Record<string, unknown>): Record<string, PartStyle>;
