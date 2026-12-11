// Adaptador React Native sobre specs/components/segmentoption.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { Pressable, Text } from 'react-native';
import { segmentOptionStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface SegmentOptionProps {
  selected?: boolean;
  onPress: () => void;
  children: string;
}

export function SegmentOption({ selected = false, onPress, children }: SegmentOptionProps) {
  const theme = useDsTheme();
  const styles = (pressed: boolean) => segmentOptionStyles({ selected }, { pressed }, theme);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} style={({ pressed }) => [styles(pressed).root.view, { flexShrink: 1 }]}>
      {({ pressed }) => <Text style={styles(pressed).root.text}>{children}</Text>}
    </Pressable>
  );
}
