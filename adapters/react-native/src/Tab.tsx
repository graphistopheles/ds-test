// Adaptador React Native sobre specs/components/tab.spec.json (specs/requirements/tabs.a11y.md).
import { Pressable, Text } from 'react-native';
import { tabStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface TabProps {
  current?: boolean;
  onPress: () => void;
  children: string;
}

export function Tab({ current = false, onPress, children }: TabProps) {
  const theme = useDsTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="link" accessibilityState={{ selected: current }}>
      {({ pressed }) => {
        const c = tabStyles({ current, href: '' }, { pressed }, theme);
        return (
          <Text style={[c.root.view, c.root.text]}>{children}</Text>
        );
      }}
    </Pressable>
  );
}
