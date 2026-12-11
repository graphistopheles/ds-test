// Adaptador React Native sobre specs/components/button.spec.json. Estilos: @ds/native (resueltos desde los tokens).
// Aquí solo estructura, semántica y a11y (specs/requirements/button.a11y.md). style = capa "extensions".
import type { ReactNode } from 'react';
import { Pressable, Text, View, type PressableProps, type PressableStateCallbackType, type StyleProp, type ViewStyle } from 'react-native';
import { buttonStyles } from '@ds/native';
import type { ButtonContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface ButtonProps extends Pick<ButtonContract, 'variant' | 'size' | 'brand' | 'disabled'> {
  children: string;
  /** Icono opcional a la derecha; decorativo (oculto a lectores de pantalla). */
  icon?: ReactNode;
  onPress?: PressableProps['onPress'];
  /** Obligatorio si el botón solo muestra un icono (button.a11y.md). */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

// hovered/focused existen en web (react-native-web) y en algunas plataformas; no en los tipos base.
type State = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

export function Button({ variant, size, brand = false, disabled = false, children, icon, onPress, accessibilityLabel, style, testID }: ButtonProps) {
  const theme = useDsTheme();
  const styles = (s: State) => buttonStyles({ variant, size, brand, disabled }, { pressed: s.pressed, hovered: s.hovered, focused: s.focused }, theme);
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={accessibilityLabel}
      style={(s) => [styles(s).root.view, style]}
    >
      {(s) => {
        const c = styles(s);
        return (
          <>
            <Text style={c.label.text}>{children}</Text>
            {icon != null && (
              <View style={c.icon.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                {icon}
              </View>
            )}
          </>
        );
      }}
    </Pressable>
  );
}
