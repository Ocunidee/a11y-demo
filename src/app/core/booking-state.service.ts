import { Service, computed, inject } from '@angular/core';

import { DemoStorageService } from './demo-storage.service';
import type { PersistedBookingState, PersistedClimber, PersistedContact } from './demo-storage.model';
import { TripsDataService } from './trips-data.service';

/**
 * Holds the selected trip, chosen departure and climbers across
 * `/sejours/:id`, `/reservation` and `/confirmation`, plus the `confirmed`
 * flag set only once the booking is actually submitted. Persisted to
 * `sessionStorage` through `DemoStorageService` so a full reload during live
 * coding keeps the current booking in progress.
 */
@Service()
export class BookingStateService {
  private readonly storage = inject(DemoStorageService);
  private readonly tripsData = inject(TripsDataService);

  private readonly booking = computed(() => this.storage.value().booking);

  readonly tripId = computed(() => this.booking().tripId);
  readonly departureDate = computed(() => this.booking().departureDate);
  readonly dialogOpen = computed(() => this.booking().dialogOpen);
  readonly selectedTab = computed(() => this.booking().selectedTab);
  readonly climbers = computed(() => this.booking().climbers);
  readonly contact = computed(() => this.booking().contact);
  readonly confirmed = computed(() => this.booking().confirmed);

  /** The currently selected trip, or `undefined` if none/invalid. */
  readonly trip = computed(() => {
    const id = this.tripId();
    return id ? this.tripsData.getById(id) : undefined;
  });

  /** The currently selected departure, or `undefined` if none/invalid. */
  readonly departure = computed(() => {
    const id = this.tripId();
    const date = this.departureDate();
    return id && date ? this.tripsData.getDeparture(id, date) : undefined;
  });

  /**
   * Whether `/reservation` has a valid, still-existing trip + departure
   * selection. Re-validates against `TripsDataService` rather than trusting
   * "something is present" in storage (route guards rely on this).
   */
  readonly hasValidSelection = computed(() => this.trip() !== undefined && this.departure() !== undefined);

  /**
   * Whether `/confirmation` may be shown: a distinct, stricter check than
   * `hasValidSelection`, since a submitted booking must stay reachable
   * even if the underlying trip/departure later became invalid.
   */
  readonly hasConfirmedBooking = computed(() => this.confirmed());

  selectTrip(tripId: string): void {
    this.updateBooking((booking) => ({ ...booking, tripId, departureDate: null }));
  }

  selectDeparture(departureDate: string): void {
    this.updateBooking((booking) => ({ ...booking, departureDate }));
  }

  setDialogOpen(open: boolean): void {
    this.updateBooking((booking) => ({ ...booking, dialogOpen: open }));
  }

  selectTab(tab: string): void {
    this.updateBooking((booking) => ({ ...booking, selectedTab: tab }));
  }

  setClimbers(climbers: PersistedClimber[]): void {
    this.updateBooking((booking) => ({ ...booking, climbers }));
  }

  setContact(contact: PersistedContact): void {
    this.updateBooking((booking) => ({ ...booking, contact }));
  }

  /** Marks the booking as submitted; only action that may set `confirmed`. */
  confirm(): void {
    this.updateBooking((booking) => ({ ...booking, confirmed: true }));
  }

  private updateBooking(updater: (booking: PersistedBookingState) => PersistedBookingState): void {
    this.storage.update((state) => ({ ...state, booking: updater(state.booking) }));
  }
}
