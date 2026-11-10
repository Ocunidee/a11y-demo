import { Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

import { BookingStateService } from '../../core/booking-state.service';
import type { Trip, TripImage } from '../../core/trip.model';

/**
 * Minimal account page, always shown as already logged in as a fixed
 * fictional user (no login/logout/auth flow, out of scope). Dogfooding
 * route, no topic surface (generate-demo.prompt.md section 4).
 *
 * Reads the shared `BookingStateService` so a just-confirmed reservation
 * (see `/reservation` → `/confirmation`) actually shows up here instead of
 * the page always claiming "no reservation yet" (the data was already
 * persisted, it just was never read by this component).
 */
@Component({
  selector: 'app-compte',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './compte.component.html',
  styleUrl: './compte.component.css',
})
export class CompteComponent {
  private readonly bookingState = inject(BookingStateService);

  protected readonly prenom = 'Camille';

  protected readonly hasConfirmedBooking = this.bookingState.hasConfirmedBooking;
  protected readonly trip = this.bookingState.trip;
  protected readonly departure = this.bookingState.departure;
  protected readonly climbers = this.bookingState.climbers;

  /**
   * The trip's main photo, matching `trip.image_principale` when set and
   * valid, falling back to `images[0]` otherwise (same rule as
   * `SejourDetailComponent.orderedImages`).
   */
  protected readonly mainImage = computed<TripImage | undefined>(() => {
    const trip = this.trip();
    return trip ? this.getMainImage(trip) : undefined;
  });

  protected readonly totalPrice = computed(() => {
    const departure = this.departure();
    const climbers = this.climbers();
    if (!departure) {
      return 0;
    }
    const climbersTotal = departure.prix * climbers.length;
    const gearTotal = climbers.reduce((climberSum, climber) => {
      const trip = this.trip();
      const gearPrices = climber.equipementSelectionne.map(
        (nom) => trip?.equipement_propose.find((item) => item.nom === nom)?.prix_location_euros ?? 0,
      );
      return climberSum + gearPrices.reduce((a, b) => a + b, 0);
    }, 0);
    return climbersTotal + gearTotal;
  });

  private getMainImage(trip: Trip): TripImage | undefined {
    const mainFichier = trip.image_principale;
    const main = mainFichier ? trip.images.find((image) => image.fichier === mainFichier) : undefined;
    return main ?? trip.images[0];
  }
}
