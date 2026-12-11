// Adaptador React Native sobre specs/components/listrow.spec.json (specs/requirements/listrow.a11y.md).
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { listRowStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface ListRowProps {
  label: string;
  value?: string;
  trailing?: ReactNode;
  onPress?: () => void;
  /** Flecha decorativa: la entrega la app (React Native no incluye SVG). */
  arrow?: ReactNode;
}

export function ListRow({ label, value, trailing, onPress, arrow }: ListRowProps) {
  const c = listRowStyles({}, {}, useDsTheme());
  const body = (
    <>
      <Text style={[c.label.view, c.label.text, { flexShrink: 1 }]}>{label}</Text>
      {trailing != null ? <View style={c.trailing.view}>{trailing}</View> : value ? <Text style={c.value.text}>{value}</Text> : null}
      {onPress && arrow != null ? (
        <View style={c.arrow.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {arrow}
        </View>
      ) : null}
    </>
  );
  return onPress ? (
    <Pressable style={c.root.view} onPress={onPress} accessibilityRole="link">
      {body}
    </Pressable>
  ) : (
    <View style={c.root.view}>{body}</View>
  );
}
