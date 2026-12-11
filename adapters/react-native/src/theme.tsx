// Tema del design system para React Native: 'light' | 'dark' (specs/tokens/semantic/color.*.json).
// Por defecto sigue el esquema del sistema; DsThemeProvider permite forzarlo.
import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { themes } from '@ds/native';

export type DsThemeName = keyof typeof themes;
const DsThemeContext = createContext<DsThemeName | null>(null);
const fromSystem = (scheme: string | null | undefined): DsThemeName => (scheme === 'dark' && 'dark' in themes ? ('dark' as DsThemeName) : 'light');

export function DsThemeProvider({ theme, children }: { theme?: DsThemeName; children: ReactNode }) {
  const system = useColorScheme();
  return <DsThemeContext.Provider value={theme ?? fromSystem(system)}>{children}</DsThemeContext.Provider>;
}

/** Nombre del tema activo. Sin provider, sigue al sistema. */
export function useDsTheme(): DsThemeName {
  const ctx = useContext(DsThemeContext);
  const system = useColorScheme();
  return ctx ?? fromSystem(system);
}

/** Valor de un token semántico en el tema activo: useToken('color.bg.canvas'). Para estilos de pantalla (capa extensions). */
export function useToken(path: string) {
  return themes[useDsTheme()][path];
}
