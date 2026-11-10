import { Component, computed, inject, signal } from '@angular/core'
import { NgOptimizedImage } from '@angular/common'
import { ActivatedRoute, Router } from '@angular/router'

import { BookingStateService } from '../../core/booking-state.service'
import { TripsDataService } from '../../core/trips-data.service'
import type { TripImage } from '../../core/trip.model'
import { ActivityBadgeComponent } from '../../shared/activity-badge/activity-badge.component'
import { FavouriteButtonComponent } from '../../shared/favourite-button/favourite-button.component'
import { NiveauRatingComponent } from '../../shared/niveau-rating/niveau-rating.component'
import { NouveauBadgeComponent } from '../../shared/nouveau-badge/nouveau-badge.component'
import { TripFaqComponent } from './trip-faq.component'
import { TripTabsComponent } from './trip-tabs.component'

/**
 * Trip detail page: 3-photo static image grid, tabs/FAQ (topic 4, already
 * fixed) and the "Réserver" button opening the "Choisir une date de départ"
 * dialog (topic 3 demo surface). In the `broken` starting state the dialog
 * is a hand-rolled `div` overlay with no focus trap/initial focus/restore —
 * the starting point for live fix 3.
 */
@Component({
  selector: 'app-sejour-detail',
  imports: [
    NgOptimizedImage,
    TripFaqComponent,
    TripTabsComponent,
    ActivityBadgeComponent,
    NiveauRatingComponent,
    NouveauBadgeComponent,
    FavouriteButtonComponent,
  ],
  templateUrl: './sejour-detail.component.html',
  styleUrl: './sejour-detail.component.css'
})
export class SejourDetailComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly tripsData = inject(TripsDataService)
  private readonly bookingState = inject(BookingStateService)
  private readonly router = inject(Router)

  protected readonly trip = this.tripsData.getById(this.route.snapshot.paramMap.get('id') ?? '')

  /**
   * Trip images reordered so `image_principale` (when set and matching a
   * `fichier` in `images`) renders first/largest in the grid; falls back to
   * `images[0]` otherwise. Keeps the template/CSS unaware of which photo is
   * "main" — they always treat index 0 as the hero slot.
   */
  protected readonly orderedImages = computed<TripImage[]>(() => {
    const trip = this.trip
    if (!trip) {
      return []
    }
    const mainFichier = trip.image_principale
    const mainIndex = mainFichier ? trip.images.findIndex((image) => image.fichier === mainFichier) : -1
    if (mainIndex <= 0) {
      return trip.images
    }
    const reordered = [...trip.images]
    const [main] = reordered.splice(mainIndex, 1)
    reordered.unshift(main)
    return reordered
  })

  protected readonly dialogOpen = signal(false)
  protected readonly selectedDeparture = signal<string | null>(null)

  /**
   * TODO (live): fix 3 — this hand-rolled overlay does not move focus into
   * the dialog on open, lets Tab escape to the page behind, and loses focus
   * to `body` on close instead of restoring it to "Réserver" (intentionally
   * not done here). Stage B replaces the whole `div` overlay with a native
   * `<dialog #dlg aria-labelledby="dlg-title">` and `showModal()`, which
   * gives all three behaviours for free.
   */
  openDialog(): void {
    this.dialogOpen.set(true)
  }

  closeDialog(): void {
    this.dialogOpen.set(false)
  }

  onBackdropKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeDialog()
    }
  }

  confirmDeparture(): void {
    if (!this.trip || !this.selectedDeparture()) {
      return;
    }
    this.bookingState.selectTrip(this.trip.id)
    this.bookingState.selectDeparture(this.selectedDeparture()!)
    this.dialogOpen.set(false)
    this.router.navigateByUrl('/reservation')
  }
}
