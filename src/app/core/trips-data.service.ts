import { Service } from '@angular/core';

import tripsDataJson from './trips-data.json';
import type { Trip, TripsDataFile } from './trip.model';

/**
 * Read-only access to the mock trip catalogue bundled with the app
 * (`trips-data.json`). There is no backend: this service is the single
 * source of truth for trip, departure and equipment data used across
 * `/sejours`, `/sejours/:id`, `/reservation` and `/confirmation`.
 */
@Service()
export class TripsDataService {
  private readonly data = tripsDataJson as TripsDataFile;

  private readonly tripsById = new Map<string, Trip>(
    this.data.trips.map((trip) => [trip.id, trip]),
  );

  /** All trips in catalogue order. */
  getAll(): Trip[] {
    return this.data.trips;
  }

  /** A single trip by id, or `undefined` if it does not exist. */
  getById(id: string): Trip | undefined {
    return this.tripsById.get(id);
  }

  /** Whether a trip id still exists in the catalogue (used by route guards). */
  exists(id: string): boolean {
    return this.tripsById.has(id);
  }

  /**
   * A single departure of a trip by date, or `undefined` if the trip or the
   * departure date does not exist (used by route guards to re-validate
   * persisted selections rather than trusting stored state blindly).
   */
  getDeparture(tripId: string, date: string) {
    return this.getById(tripId)?.departs.find((depart) => depart.date === date);
  }

  /** Distinct, sorted list of `activite` facet values present in the catalogue. */
  getActivites(): string[] {
    return this.uniqueSorted(this.data.trips.map((trip) => trip.activite));
  }

  /** Distinct, sorted list of `region` facet values present in the catalogue. */
  getRegions(): string[] {
    return this.uniqueSorted(this.data.trips.map((trip) => trip.region));
  }

  /** Distinct, sorted list of `format` facet values present in the catalogue. */
  getFormats(): string[] {
    return this.uniqueSorted(this.data.trips.map((trip) => trip.format));
  }

  private uniqueSorted(values: string[]): string[] {
    return [...new Set(values)].sort((a, b) => a.localeCompare(b, 'fr'));
  }
}
