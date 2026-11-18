import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { NgOptimizedImage } from '@angular/common'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'

import { FavouritesService } from '../../core/favourites.service'
import { TripsDataService } from '../../core/trips-data.service'
import { ActivityBadgeComponent } from '../../shared/activity-badge/activity-badge.component'
import { FavouriteButtonComponent } from '../../shared/favourite-button/favourite-button.component'
import { NiveauRatingComponent } from '../../shared/niveau-rating/niveau-rating.component'
import { NouveauBadgeComponent } from '../../shared/nouveau-badge/nouveau-badge.component'

/**
 * Landing page: hero + instant search/filters + trip cards, merged into a
 * single `/sejours` route (the `/` route redirects here). Cards show a
 * title, image, badges and an independent favourite button; the card
 * itself is made fully clickable via a pre-written stretched-link CSS rule
 * (`.card-title a::after`). In the `broken` starting state the title is an
 * `<h3 (click)>` instead of a native link — the starting point for live
 * fix 1. `RouterLink` is already imported/registered below even though it
 * is unused until Stage B's template line uses it (a harmless Angular
 * "not used within the template" compiler warning is expected in the
 * meantime), so the live fix needs no TypeScript import edit. The skip
 * link (topic 2 demo surface) bypasses the heavy header to land on the
 * hero/search form here.
 */
@Component({
  selector: 'app-sejours',
  imports: [
    NgOptimizedImage,
    RouterLink,
    ActivityBadgeComponent,
    NiveauRatingComponent,
    NouveauBadgeComponent,
    FavouriteButtonComponent,
  ],
  templateUrl: './sejours.component.html',
  styleUrl: './sejours.component.css',
})
export class SejoursComponent {
  private readonly tripsData = inject(TripsDataService)
  private readonly favourites = inject(FavouritesService)
  private readonly route = inject(ActivatedRoute)
  private readonly router = inject(Router)

  protected readonly activites = this.tripsData.getActivites()
  protected readonly regions = this.tripsData.getRegions()
  protected readonly formats = this.tripsData.getFormats()

  private readonly queryParamMap = toSignal(this.route.queryParamMap, {
    requireSync: true,
  })

  protected readonly activiteFilter = computed(() => this.queryParamMap().get('activite') ?? '')
  protected readonly regionFilter = computed(() => this.queryParamMap().get('region') ?? '')
  protected readonly formatFilter = computed(() => this.queryParamMap().get('format') ?? '')
  protected readonly nouveauteFilter = computed(
    () => this.queryParamMap().get('nouveaute') === 'true',
  )
  protected readonly favorisFilter = computed(() => this.queryParamMap().get('favoris') === 'true')
  protected readonly textFilter = computed(() =>
    (this.queryParamMap().get('q') ?? '').trim().toLowerCase(),
  )

  protected readonly trips = computed(() => {
    const activite = this.activiteFilter()
    const region = this.regionFilter()
    const format = this.formatFilter()
    const nouveaute = this.nouveauteFilter()
    const favoris = this.favorisFilter()
    const text = this.textFilter()

    return this.tripsData.getAll().filter((trip) => {
      if (activite && trip.activite !== activite) return false
      if (region && trip.region !== region) return false
      if (format && trip.format !== format) return false
      if (nouveaute && !trip.nouveaute) return false
      if (favoris && !this.favourites.isFavourite(trip.id)) return false
      if (
        text &&
        !(trip.nom.toLowerCase().includes(text) || trip.region.toLowerCase().includes(text))
      ) {
        return false
      }
      return true
    })
  })

  /**
   * TODO (live) fix 1 — le `<h3 (click)>` fonctionne à la souris mais n'est
   * ni focusable ni activable au clavier (WCAG 2.1.1, 4.1.2 — RGAA 7.1, 7.2).
   */
  openTrip(id: string): void {
    this.router.navigate(['/sejours', id])
  }

  setFilter(key: 'activite' | 'region' | 'format', value: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [key]: value || null, f: false },
      queryParamsHandling: 'merge',
    })
  }
}
