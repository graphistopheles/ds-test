// Adaptador React Native sobre specs/components/sidenav.spec.json (specs/requirements/sidenav.a11y.md).
// En móvil va dentro de un drawer de la app (react-navigation u otro): aquí solo el contenido.
import { Text, View } from 'react-native';
import { sideNavStyles } from '@ds/native';
import { useDsTheme } from './theme';
import { SideNavItem } from './SideNavItem';

export interface SideNavProps {
  ariaLabel?: string;
  brand: string;
  items: { label: string; current?: boolean; onPress: () => void }[];
}

export function SideNav({ ariaLabel = 'Principal', brand, items }: SideNavProps) {
  const c = sideNavStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessibilityLabel={ariaLabel}>
      <Text style={c.brand.text} accessibilityRole="header">
        {brand}
      </Text>
      <View style={c.list.view}>
        {items.map((item) => (
          <SideNavItem key={item.label} current={item.current} onPress={item.onPress}>
            {item.label}
          </SideNavItem>
        ))}
      </View>
    </View>
  );
}
