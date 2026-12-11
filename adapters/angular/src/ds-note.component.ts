// Adaptador Angular sobre specs/components/note.spec.json (specs/requirements/note.a11y.md).
// Uso: <ds-note>Crear requiere aprobación · pausar no</ds-note>
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { note, cx } from '@ds/core';

@Component({
  selector: 'ds-note',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<p [class]="rootClass()" [attr.role]="live() ? 'status' : null"><ng-content /></p>`,
})
export class DsNoteComponent {
  readonly live = input(false);
  readonly dsClass = input<string>();
  protected readonly rootClass = computed(() => cx(note().root, this.dsClass()));
}
