import { Component, ElementRef, computed, input, signal, viewChildren } from '@angular/core';

import type { Trip } from '../../core/trip.model';
import { IconComponent } from '../../shared/icon/icon.component';

interface TabDefinition {
  id: 'itineraire' | 'equipement' | 'avis';
  label: string;
}

const TABS: TabDefinition[] = [
  { id: 'itineraire', label: 'Itinéraire' },
  { id: 'equipement', label: 'Équipement' },
  { id: 'avis', label: 'Avis' },
];

/**
 * Tabs (Itinéraire / Équipement / Avis) on the trip detail page, shipped
 * already fixed (topic 4). No native HTML element covers tabs, so this
 * follows the WAI-ARIA APG tabs pattern by hand: `role="tablist"` /
 * `role="tab"` with roving tabindex, `role="tabpanel"` linked by
 * `aria-labelledby`, and Left/Right/Home/End keyboard support with
 * activation following focus (panels are light, per the prompt).
 *
 * A disabled-by-default Angular Aria variant of the same tabs lives in
 * `trip-tabs-aria.component.ts` for teams that want the directive-managed
 * version instead of this hand-rolled one.
 */
@Component({
  selector: 'app-trip-tabs',
  imports: [IconComponent],
  templateUrl: './trip-tabs.component.html',
  styleUrl: './trip-tabs.component.css',
})
export class TripTabsComponent {
  readonly trip = input.required<Trip>();

  protected readonly tabs = TABS;
  protected readonly selectedTabId = signal<TabDefinition['id']>('itineraire');

  protected readonly selectedIndex = computed(() =>
    this.tabs.findIndex((tab) => tab.id === this.selectedTabId()),
  );

  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  selectTab(id: TabDefinition['id']): void {
    this.selectedTabId.set(id);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = this.tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = this.tabs[nextIndex];
    this.selectedTabId.set(nextTab.id);
    this.focusTab(nextIndex);
  }

  private focusTab(index: number): void {
    this.tabButtons()[index]?.nativeElement.focus();
  }
}
