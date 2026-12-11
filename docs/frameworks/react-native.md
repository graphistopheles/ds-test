# React Native (Expo)

Adaptador: `adapters/react-native/src` (`Button`, `Input`, `Card`, `Badge`, `DsThemeProvider`, `useDsTheme`, `useToken`). Sin CSS: los estilos salen de `@ds/native`, que resuelve el contrato con los valores del tema (`@ds/tokens/native`). Verificado con Expo (blank-typescript): `tsc --noEmit` y bundle de Metro.

## Crear una app
```bash
npm run add:app -- --framework react-native --name mobile
cd apps/mobile
npx expo start            # Expo Go, simulador iOS/Android o web
```
Qué hace: `npx create-expo-app@latest mobile --template blank-typescript --no-install`, copia el adaptador a `src/ds`, reemplaza `App.tsx` por una pantalla de ejemplo y añade `@ds/core`, `@ds/native`, `@ds/tokens`. Expo SDK 52+ detecta el monorepo sin configurar Metro.

## Proyecto existente (Expo o React Native CLI)
```bash
npm run add:app -- --framework react-native --target ../mi-app
cd ../mi-app && npm install @<scope>/core @<scope>/native @<scope>/tokens
```
React Native CLI sin Expo: Metro 0.82+ (RN 0.79+) resuelve `exports` por defecto. En versiones anteriores, activa `resolver.unstable_enablePackageExports = true` en `metro.config.js`.

## Uso
```tsx
import { Badge, Button, Card, DsThemeProvider, Input, useToken } from './src/ds';

export default function App() {
  return (
    <DsThemeProvider>               {/* sin `theme`, sigue al sistema; theme="dark" lo fuerza */}
      <Screen />
    </DsThemeProvider>
  );
}

function Screen() {
  const [email, setEmail] = useState('');
  return (
    <ScrollView style={{ backgroundColor: useToken('color.bg.canvas') as string }} contentContainerStyle={{ padding: useToken('space.inset.lg') as number }}>
      <Input label="Correo de trabajo" type="email" value={email} onChangeText={setEmail} helper="Nunca lo compartimos." />
      <Button variant="primary" onPress={save}>Guardar</Button>
      <Card title="Tokens" description="Tres capas" interactive onPress={open} />
    </ScrollView>
  );
}
```
- Estilos de pantalla (capa extensions): `useToken('<ruta semántica>')`. `padding: 12` falla en `npm run lint:consumption`.
- Estados: `pressed` = `active` del contrato; `hovered`/`focused` en web y plataformas con puntero o teclado; `disabled` e `invalid` salen de las props.
- Mapeo: `background` → `backgroundColor`, `padding-inline` → `paddingHorizontal`, `typography.*` → `fontSize`, `lineHeight` (px absolutos), `fontWeight`, `letterSpacing`; `shadow.*` → `shadow*` + `elevation`. Sin equivalente: `outline`, `cursor`, `transition`, `position: sticky`.
- Tipografía: el tema móvil (`typography.mobile.json`) se aplica siempre. Las fuentes se cargan con `expo-font`; por defecto se usa la del sistema.

## Estilos sin los componentes
```ts
import { buttonStyles, themes } from '@ds/native';
const s = buttonStyles({ variant: 'outline' }, { pressed: true }, 'dark');   // { root: { view, text }, label: …, icon: … }
themes.light['color.text.primary'];                                          // valor resuelto
```

## Deploy
EAS Build / Submit / Update: ver [05-despliegue.md](../05-despliegue.md#react-native-expo).
