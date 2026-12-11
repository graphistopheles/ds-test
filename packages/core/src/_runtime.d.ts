// GENERADO desde ds.config.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
export declare function classes<P extends string>(block: string, parts: readonly P[], modifiers: readonly string[], defaults: Record<string, unknown>, props?: Record<string, unknown>, allowed?: Record<string, readonly string[]>): Record<P, string>;
export declare const cx: (...list: unknown[]) => string;
/** Aviso en desarrollo (una vez por mensaje); no hace nada con NODE_ENV=production. */
export declare function devWarn(message: string): void;
/** href seguro: relativo, #ancla, http(s), mailto o tel; otros esquemas → destino inerte. */
export declare function safeHref(href: string | undefined | null): string | undefined;
/** Parte que representa value sobre max, entre 0 y 100 (ADR-0016). */
export declare function dataPercent(value: string | number | undefined, max?: string | number): number;
export interface Example { name: string; props: Record<string, unknown>; content?: Record<string, string> }
