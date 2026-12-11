// Pantalla de ejemplo creada por `npm run add:app`. Solo componentes del sistema + maquetación con tokens del tema.
import { useState } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { Badge, Button, Card, DsThemeProvider, Input, useDsTheme, useToken } from './src/ds';

function Screen() {
  const theme = useDsTheme();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const gap = useToken('space.stack.md') as number;
  return (
    <ScrollView style={{ backgroundColor: useToken('color.bg.canvas') as string }} contentContainerStyle={{ padding: useToken('space.inset.lg') as number, gap }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={{ gap: useToken('space.stack.sm') as number, alignItems: 'flex-start' }}>
        <Badge tone="category" category="orange">
          React Native
        </Badge>
        <Text accessibilityRole="header" style={{ color: useToken('color.text.primary') as string, fontSize: useToken('typography.heading-h2.font-size') as number, fontWeight: '700' }}>
          Hola desde el design system
        </Text>
      </View>
      <Card title="Tokens en 3 capas" description="Primitivos, semánticos y de componente." footer={<Button variant="outline">Ver tokens</Button>} />
      <Input label="Correo de trabajo" type="email" helper="Te escribiremos solo para esta demo." value={email} onChangeText={setEmail} />
      <Button onPress={() => setSent(true)}>Enviar</Button>
      {sent ? (
        <Badge tone="success" emphasis="solid">
          Enviado
        </Badge>
      ) : null}
    </ScrollView>
  );
}

export default function App() {
  return (
    <DsThemeProvider>
      <Screen />
    </DsThemeProvider>
  );
}
