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
import { TripFaqComponent } from './trip-faq/trip-faq.component'
import { TripTabsComponent } from './trip-tabs/trip-tabs.component'

/**
 * Trip detail page. In the `broken` starting state the dialog
 * is a hand-rolled `div` overlay with no focus trap/initial focus/restore —
 * the starting point for live fix 3. The native `<dialog>`/`::backdrop` CSS
 * is already pre-written in `sejour-detail.component.css`, inert until a
 * `<dialog>` element exists in the template.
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
  styleUrl: './sejour-detail.component.css',
})
export class SejourDetailComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly tripsData = inject(TripsDataService)
  private readonly bookingState = inject(BookingStateService)
  private readonly router = inject(Router)

  protected readonly trip = this.tripsData.getById(this.route.snapshot.paramMap.get('id') ?? '')

  protected readonly orderedImages = computed<TripImage[]>(() => {
    const trip = this.trip
    if (!trip) {
      return []
    }
    const mainFichier = trip.image_principale
    const mainIndex = mainFichier
      ? trip.images.findIndex((image) => image.fichier === mainFichier)
      : -1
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
   * TODO (live) fix 3 — cette fenêtre modale « faite maison » ne piège pas
   * le focus, ne le déplace pas à l'ouverture et ne le restaure pas à la
   * fermeture (WCAG 2.4.3, 2.1.2 — RGAA 12.8, 12.9).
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

  /**
   * TODO (live) fix 3 — la signature change une fois `<dialog>` en place
   */
  confirmDeparture(dlg: HTMLDialogElement): void {
    if (!this.trip || !this.selectedDeparture()) {
      return
    }
    this.bookingState.selectTrip(this.trip.id)
    this.bookingState.selectDeparture(this.selectedDeparture()!)
    dlg.close()
    this.router.navigateByUrl('/reservation')
  }
}
