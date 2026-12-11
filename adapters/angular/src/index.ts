// Adaptador Angular del design system (componentes standalone; Angular 17.1+ por signal inputs).
// Requiere en src/styles.css: @import '@ds/css/ds.css'; (tokens + base + componentes).
import { DsBadgeComponent } from './ds-badge.component';
import { DsBreadcrumbComponent } from './ds-breadcrumb.component';
import { DsButtonComponent } from './ds-button.component';
import { DsCardComponent } from './ds-card.component';
import { DsCheckboxComponent } from './ds-checkbox.component';
import { DsTableComponent, DsTableHeadDirective, DsTableBodyDirective, DsTableRowDirective, DsTableHeaderCellComponent, DsTableCellComponent } from './ds-table.component';
import { DsInputComponent } from './ds-input.component';
import { DsNoteComponent } from './ds-note.component';
import { DsSelectComponent } from './ds-select.component';
import { DsSideNavComponent } from './ds-side-nav.component';
import { DsSideNavItemComponent } from './ds-side-nav-item.component';
import { DsStatComponent } from './ds-stat.component';
import { DsTabComponent } from './ds-tab.component';
import { DsProgressBarComponent } from './ds-progress-bar.component';
import { DsProgressRingComponent } from './ds-progress-ring.component';
import { DsIconComponent } from './ds-icon.component';
import { DsLogoComponent } from './ds-logo.component';
import { DsAvatarComponent } from './ds-avatar.component';
import { DsListRowComponent } from './ds-list-row.component';
import { DsScreenHeaderComponent } from './ds-screen-header.component';
import { DsTextareaComponent } from './ds-textarea.component';
import { DsNoticeComponent } from './ds-notice.component';
import { DsStepComponent } from './ds-step.component';
import { DsStepperComponent } from './ds-stepper.component';
import { DsSectionTitleComponent } from './ds-section-title.component';
import { DsSegmentOptionComponent } from './ds-segment-option.component';
import { DsSegmentedControlComponent } from './ds-segmented-control.component';
import { DsTabBarComponent } from './ds-tab-bar.component';
import { DsTabBarItemComponent } from './ds-tab-bar-item.component';
import { DsTabsComponent } from './ds-tabs.component';

export { DsBadgeComponent, DsBreadcrumbComponent, DsButtonComponent, DsCardComponent, DsCheckboxComponent, DsInputComponent, DsNoteComponent, DsSelectComponent, DsSideNavComponent, DsSideNavItemComponent, DsStatComponent, DsTabComponent, DsTabsComponent, DsStepperComponent, DsStepComponent, DsNoticeComponent, DsTextareaComponent, DsScreenHeaderComponent, DsListRowComponent, DsIconComponent, DsLogoComponent, DsAvatarComponent, DsProgressBarComponent, DsSectionTitleComponent, DsSegmentOptionComponent, DsSegmentedControlComponent, DsTabBarComponent, DsTabBarItemComponent, DsTableComponent, DsTableHeadDirective, DsTableBodyDirective, DsTableRowDirective, DsTableHeaderCellComponent, DsTableCellComponent };
/** Importa todo de una vez: imports: [...DS_COMPONENTS] */
export const DS_COMPONENTS = [DsBadgeComponent, DsBreadcrumbComponent, DsButtonComponent, DsCardComponent, DsCheckboxComponent, DsInputComponent, DsNoteComponent, DsSelectComponent, DsSideNavComponent, DsSideNavItemComponent, DsStatComponent, DsTabComponent, DsTabsComponent, DsStepperComponent, DsStepComponent, DsNoticeComponent, DsTextareaComponent, DsScreenHeaderComponent, DsListRowComponent, DsIconComponent, DsLogoComponent, DsAvatarComponent, DsProgressBarComponent, DsSectionTitleComponent, DsSegmentOptionComponent, DsSegmentedControlComponent, DsTabBarComponent, DsTabBarItemComponent, DsTableComponent, DsTableHeadDirective, DsTableBodyDirective, DsTableRowDirective, DsTableHeaderCellComponent, DsTableCellComponent] as const;
