import { Component, computed, inject, input } from '@angular/core'
import { FavouritesService } from '../../core/favourites.service'
import { IconComponent } from '../icon/icon.component'

/**
 * Independent favourite toggle `<button>` shown on each trip card (and the
 * trip detail page). Sits on top of the card's stretched link
 * (`position: relative; z-index: 1`, generate-demo.prompt.md section 3/5)
 * and gets an `aria-label` reflecting its current state rather than relying
 * on the heart icon alone.
 */
@Component({
  selector: 'button [app-favourite-button]',
  imports: [IconComponent],
  templateUrl: './favourite-button.component.html',
  styleUrl: './favourite-button.component.css',
  host: {
    type: 'button',
    '[class.is-active]': 'isFavourite()',
    '[attr.aria-label]': 'label()',
    '(click)': 'toggle()',
  },
})
export class FavouriteButtonComponent {
  private readonly favourites = inject(FavouritesService)

  readonly tripId = input.required<string>()

  protected readonly isFavourite = computed(() => this.favourites.isFavourite(this.tripId()))
  protected readonly label = computed(() =>
    this.isFavourite() ? 'Retirer des favoris' : 'Ajouter aux favoris',
  )

  toggle(): void {
    this.favourites.toggle(this.tripId())
  }
}
