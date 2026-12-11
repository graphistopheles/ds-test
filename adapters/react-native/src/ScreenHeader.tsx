// Adaptador React Native sobre specs/components/screenheader.spec.json (specs/requirements/screenheader.a11y.md).
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { screenHeaderStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  backLabel?: string;
  /** Flecha decorativa: la entrega la app (React Native no incluye SVG). */
  backIcon?: ReactNode;
  action?: ReactNode;
}

export function ScreenHeader({ title, onBack, backLabel = 'Volver', backIcon, action }: ScreenHeaderProps) {
  const c = screenHeaderStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view}>
      {onBack ? (
        <Pressable style={c.back.view} onPress={onBack} accessibilityRole="button" accessibilityLabel={backLabel}>
          {backIcon != null ? <View style={c.backIcon.view}>{backIcon}</View> : <Text style={c.back.text}>{backLabel}</Text>}
        </Pressable>
      ) : null}
      <Text style={[c.title.view, c.title.text, { flexShrink: 1 }]} accessibilityRole="header">
        {title}
      </Text>
      {action != null ? <View style={c.action.view}>{action}</View> : null}
    </View>
  );
}
