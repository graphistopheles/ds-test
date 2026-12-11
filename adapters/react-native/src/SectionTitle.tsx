// Adaptador React Native sobre specs/components/sectiontitle.spec.json (specs/requirements/sectiontitle.a11y.md).
import { Pressable, Text, View } from 'react-native';
import { sectionTitleStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface SectionTitleProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionTitle({ title, actionLabel, onAction }: SectionTitleProps) {
  const theme = useDsTheme();
  const styles = (pressed: boolean) => sectionTitleStyles({}, { pressed }, theme);
  const c = styles(false);
  return (
    <View style={c.root.view}>
      <Text style={c.title.text} accessibilityRole="header">
        {title}
      </Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} accessibilityRole="link" accessibilityLabel={`${actionLabel}: ${title}`} style={({ pressed }) => styles(pressed).action.view}>
          {({ pressed }) => <Text style={styles(pressed).action.text}>{actionLabel}</Text>}
        </Pressable>
      ) : null}
    </View>
  );
}
