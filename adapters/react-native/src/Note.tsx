// Adaptador React Native sobre specs/components/note.spec.json (specs/requirements/note.a11y.md).
import { Text, View } from 'react-native';
import { noteStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface NoteProps {
  /** La nota cambia mientras el usuario está en la vista: se anuncia. */
  live?: boolean;
  children: string;
}

export function Note({ live = false, children }: NoteProps) {
  const c = noteStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessibilityLiveRegion={live ? 'polite' : 'none'}>
      <Text style={c.root.text}>{children}</Text>
    </View>
  );
}
