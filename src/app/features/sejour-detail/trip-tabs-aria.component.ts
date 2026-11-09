import { Component, input, signal } from '@angular/core';
import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';

import type { Trip } from '../../core/trip.model';

/**
 * Angular Aria variant of the trip detail tabs (`trip-tabs.component.ts`),
 * disabled by default per the prompt ("provide the code with Angular Aria
 * where applicable so that Angular developers can easily enable it if
 * needed"). The `ngTabs`/`ngTabList`/`ngTab`/`ngTabPanel` directives handle
 * roving tabindex, arrow/Home/End key handling and the `aria-selected`/
 * `aria-controls`/`aria-labelledby` wiring that `trip-tabs.component.ts`
 * implements by hand above.
 *
 * Not routed anywhere: swap `TripTabsComponent` for this component in
 * `sejour-detail.component.ts` to enable it.
 */
@Component({
  selector: 'app-trip-tabs-aria',
  imports: [Tab, TabContent, TabList, TabPanel, Tabs],
  templateUrl: './trip-tabs-aria.component.html',
  styleUrl: './trip-tabs.component.css',
})
export class TripTabsAriaComponent {
  readonly trip = input.required<Trip>();

  protected readonly selectedTab = signal<'itineraire' | 'equipement' | 'avis'>('itineraire');
}
