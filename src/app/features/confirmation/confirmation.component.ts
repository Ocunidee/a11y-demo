import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BookingStateService } from '../../core/booking-state.service';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Confirmation page (topic 5): focus lands on the "Réservation confirmée"
 * heading via `RouterFocusService` (enabled once in `SiteLayoutComponent`),
 * and a short booking summary is announced through a polite live region
 * (WCAG 4.1.3) so screen reader users hear the outcome without needing to
 * read the whole page.
 */
@Component({
  selector: 'app-confirmation',
  imports: [RouterLink, IconComponent],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css',
})
export class ConfirmationComponent {
  private readonly bookingState = inject(BookingStateService);

  protected readonly trip = this.bookingState.trip;
  protected readonly departure = this.bookingState.departure;
  protected readonly climbers = this.bookingState.climbers;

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

  protected readonly summary = computed(() => {
    const trip = this.trip();
    const departure = this.departure();
    if (!trip || !departure) {
      return '';
    }
    const climbersCount = this.climbers().length;
    const climbersLabel = climbersCount > 1 ? 'grimpeurs' : 'grimpeur';
    return `Réservation confirmée pour ${trip.nom}, départ du ${departure.date}, ${climbersCount} ${climbersLabel}, total ${this.totalPrice()} €.`;
  });
}
