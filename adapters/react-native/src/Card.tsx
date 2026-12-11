// Adaptador React Native sobre specs/components/card.spec.json (specs/requirements/card.a11y.md).
import type { ReactNode } from 'react';
import { Pressable, Text, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { cardStyles } from '@ds/native';
import type { CardContract } from '@ds/core';
import { useDsTheme, type DsThemeName } from './theme';

export interface CardProps extends Pick<CardContract, 'padding' | 'size' | 'width' | 'interactive' | 'selected'> {
  title: string;
  description?: string;
  eyebrow?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  /** Con interactive, toda la card es pulsable (equivale al enlace de la web). */
  onPress?: PressableProps['onPress'];
  style?: StyleProp<ViewStyle>;
}

function CardBody({ c, title, description, eyebrow, footer, children }: Pick<CardProps, 'title' | 'description' | 'eyebrow' | 'footer' | 'children'> & { c: ReturnType<typeof cardStyles> }) {
  return (
    <>
      {eyebrow != null && <View style={c.eyebrow.view}>{eyebrow}</View>}
      <Text style={c.title.text} accessibilityRole="header">
        {title}
      </Text>
      {description ? <Text style={c.description.text}>{description}</Text> : null}
      {children}
      {footer != null && <View style={c.footer.view}>{footer}</View>}
    </>
  );
}

export function Card({ padding, size, width, interactive = false, selected = false, onPress, style, ...content }: CardProps) {
  const theme: DsThemeName = useDsTheme();
  const styles = (pressed: boolean) => cardStyles({ padding, size, width, interactive, selected }, { pressed }, theme);
  if (interactive && onPress) {
    return (
      <Pressable accessibilityRole="link" accessibilityState={{ selected }} accessibilityLabel={[content.title, content.description].filter(Boolean).join('. ')} onPress={onPress} style={({ pressed }) => [styles(pressed).root.view, style]}>
        {/* card.a11y: una card pulsable no contiene otros controles (sin footer ni children). */}
        {({ pressed }) => <CardBody c={styles(pressed)} title={content.title} description={content.description} eyebrow={content.eyebrow} />}
      </Pressable>
    );
  }
  const c = styles(false);
  return (
    <View style={[c.root.view, style]}>
      <CardBody c={c} {...content} />
    </View>
  );
}
