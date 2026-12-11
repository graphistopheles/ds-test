// Adaptador React Native sobre specs/components/notice.spec.json (specs/requirements/notice.a11y.md).
import { Text, View } from 'react-native';
import { noticeStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface NoticeProps {
  title: string;
  children: string;
}

export function Notice({ title, children }: NoticeProps) {
  const c = noticeStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessible>
      <Text style={c.title.text}>{title}</Text>
      <Text style={c.body.text}>{children}</Text>
    </View>
  );
}
