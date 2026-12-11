// Adaptador Angular sobre specs/components/table.spec.json, tableheadercell y tablecell (specs/requirements/table.a11y.md).
// Las celdas son directivas de atributo para no romper el DOM de la tabla:
//   <ds-table label="Facturas"><thead><tr dsTableRow><th dsTableHeaderCell align="end" sort="none" (sort)="…">Monto</th></tr></thead>
//   <tbody><tr dsTableRow><td dsTableCell align="end">$ 1.000</td></tr></tbody></ds-table>
import { ChangeDetectionStrategy, Component, Directive, computed, input, output } from '@angular/core';
import { table, tableHeaderCell, tableCell, cx, icons, type TableHeaderCellContract, type TableCellContract } from '@ds/core';

const t = table({ label: '' });

@Component({
  selector: 'ds-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<div [class]="rootClass()"><table [class]="c.table" [attr.aria-label]="labelledBy() ? null : label()" [attr.aria-labelledby]="labelledBy() ?? null"><ng-content /></table></div>`,
})
export class DsTableComponent {
  readonly label = input<string>();
  readonly labelledBy = input<string>();
  readonly dsClass = input<string>();
  protected readonly c = t;
  protected readonly rootClass = computed(() => cx(t.root, this.dsClass()));
}

@Directive({ selector: 'thead[dsTableHead]', standalone: true, host: { '[class]': 'cls' } })
export class DsTableHeadDirective {
  protected readonly cls = t.head;
}
@Directive({ selector: 'tbody[dsTableBody]', standalone: true, host: { '[class]': 'cls' } })
export class DsTableBodyDirective {
  protected readonly cls = t.body;
}
@Directive({ selector: 'tr[dsTableRow]', standalone: true, host: { '[class]': 'cls' } })
export class DsTableRowDirective {
  protected readonly cls = t.row;
}

const PATH: Record<string, string> = { none: icons.sort, ascending: icons['sort-up'], descending: icons['sort-down'] };

@Component({
  selector: 'th[dsTableHeaderCell]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'c().root', scope: 'col', '[attr.aria-sort]': "sort() === 'off' ? null : sort()" },
  template: `
    @if (sort() === 'off') {
      <span [class]="c().label"><ng-content /></span>
    } @else {
      <button [class]="c().button" type="button" (click)="sorted.emit()">
        <span [class]="c().label"><ng-content /></span>
        <span [class]="c().indicator" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path [attr.d]="path()" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
      </button>
    }
  `,
})
export class DsTableHeaderCellComponent {
  readonly align = input<TableHeaderCellContract['align']>();
  readonly sort = input<NonNullable<TableHeaderCellContract['sort']>>('off');
  readonly sorted = output<void>({ alias: 'sort' });
  protected readonly c = computed(() => tableHeaderCell({ align: this.align(), sort: this.sort() }));
  protected readonly path = computed(() => PATH[this.sort()] ?? '');
}

@Component({
  selector: 'td[dsTableCell]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'c().root' },
  template: `<span [class]="c().content"><ng-content /></span>`,
})
export class DsTableCellComponent {
  readonly align = input<TableCellContract['align']>();
  protected readonly c = computed(() => tableCell({ align: this.align() }));
}
