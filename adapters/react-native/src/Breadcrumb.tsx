// Adaptador React Native sobre specs/components/breadcrumb.spec.json (specs/requirements/breadcrumb.a11y.md).
// Los niveles anteriores son pulsables (onPress de la app); el último es la vista actual.
import { Pressable, Text, View } from 'react-native';
import { breadcrumbStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface BreadcrumbProps {
  items: { label: string; onPress?: () => void }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const c = breadcrumbStyles({}, {}, useDsTheme());
  return (
    <View style={c.list.view} accessibilityLabel="Ruta">
      {items.map((item, i) =>
        i === items.length - 1 ? (
          <Text key={`${i}-${item.label}`} style={[c.list.text, c.current.text]} accessibilityState={{ selected: true }}>
            {item.label}
          </Text>
        ) : (
          <View key={`${i}-${item.label}`} style={c.item.view}>
            <Pressable onPress={item.onPress} accessibilityRole="link">
              <Text style={[c.list.text, c.link.text]}>{item.label}</Text>
            </Pressable>
            <Text style={[c.list.text, c.separator.text]} accessibilityElementsHidden importantForAccessibility="no">
              /
            </Text>
          </View>
        ),
      )}
    </View>
  );
}
