// Adaptador Angular sobre specs/components/badge.spec.json (specs/requirements/badge.a11y.md).
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { badge, cx, type BadgeContract } from '@ds/core';

@Component({
  selector: 'ds-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<span [class]="rootClass()">@if (dot()) {<span [class]="classes().indicator" aria-hidden="true"><svg viewBox="0 0 16 16" width="100%" height="100%" focusable="false"><circle cx="8" cy="8" r="3" fill="currentColor" /></svg></span>}<ng-content /></span>`,
})
export class DsBadgeComponent {
  readonly tone = input<BadgeContract['tone']>();
  readonly category = input<BadgeContract['category']>();
  readonly emphasis = input<BadgeContract['emphasis']>();
  readonly dot = input<boolean>(false);
  readonly dsClass = input<string>();
  protected readonly classes = computed(() => badge({ tone: this.tone(), category: this.category(), emphasis: this.emphasis(), dot: this.dot() }));
  protected readonly rootClass = computed(() => cx(this.classes().root, this.dsClass()));
}
