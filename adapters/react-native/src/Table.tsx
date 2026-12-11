// Adaptador React Native sobre specs/components/table.spec.json, tableheadercell y tablecell (specs/requirements/table.a11y.md).
// En móvil una tabla ancha se desplaza en horizontal (ScrollView); cada fila es una View en fila.
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { tableStyles, tableHeaderCellStyles, tableCellStyles } from '@ds/native';
import type { TableHeaderCellContract, TableCellContract } from '@ds/core';
import { useDsTheme } from './theme';

export function Table({ label, children }: { label: string; children: ReactNode }) {
  const c = tableStyles({ label }, {}, useDsTheme());
  return (
    <ScrollView horizontal style={c.root.view} accessibilityLabel={label}>
      <View style={c.table.view}>{children}</View>
    </ScrollView>
  );
}

export function TableRow({ children }: { children: ReactNode }) {
  const c = tableStyles({ label: '' }, {}, useDsTheme());
  return <View style={c.row.view}>{children}</View>;
}

export function TableHeaderCell({ align, sort = 'off', onSort, children }: TableHeaderCellContract & { onSort?: () => void; children: string }) {
  const theme = useDsTheme();
  const glyph = { none: '↕', ascending: '↑', descending: '↓', off: '' }[sort];
  if (sort === 'off') {
    const c = tableHeaderCellStyles({ align, sort }, {}, theme);
    return (
      <View style={c.root.view}>
        <Text style={c.root.text}>{children}</Text>
      </View>
    );
  }
  return (
    <Pressable onPress={onSort} accessibilityRole="button" accessibilityHint={sort === 'none' ? undefined : sort === 'ascending' ? 'Orden ascendente' : 'Orden descendente'}>
      {({ pressed }) => {
        const c = tableHeaderCellStyles({ align, sort }, { pressed }, theme);
        return (
          <View style={[c.root.view, c.button.view]}>
            <Text style={c.button.text}>{children}</Text>
            <Text style={c.indicator.text} accessibilityElementsHidden importantForAccessibility="no">
              {glyph}
            </Text>
          </View>
        );
      }}
    </Pressable>
  );
}

export function TableCell({ align, children }: TableCellContract & { children: ReactNode }) {
  const c = tableCellStyles({ align }, {}, useDsTheme());
  return <View style={c.root.view}>{typeof children === 'string' ? <Text style={c.root.text}>{children}</Text> : children}</View>;
}
