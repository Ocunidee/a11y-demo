import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

import type { TripNiveau } from '../../core/trip.model';

const NIVEAU_SCORE: Record<TripNiveau, number> = {
  Débutant: 1,
  Intermédiaire: 2,
  Confirmé: 3,
};

/**
 * 3-mountain scale derived from a trip's `niveau` field (generate-demo
 * prompt.md section 5). Always shown next to the visible "Niveau : ..."
 * text; exposes an `aria-label` equivalent for contexts where that text
 * isn't adjacent, so the rating is never conveyed by icon alone.
 */
@Component({
  selector: 'app-niveau-rating',
  imports: [NgOptimizedImage],
  templateUrl: './niveau-rating.component.html',
  styleUrl: './niveau-rating.component.css',
  host: {
    '[attr.aria-label]': 'standalone() ? label() : null',
    '[attr.role]': 'standalone() ? \'img\' : null'
  }
})
export class NiveauRatingComponent {
  readonly niveau = input.required<TripNiveau>();
  /** Set to false when the "Niveau : ..." text is already adjacent in the DOM. */
  readonly standalone = input(false);

  protected readonly score = computed(() => NIVEAU_SCORE[this.niveau()]);
  protected readonly peaks = computed(() => [1, 2, 3]);
  protected readonly label = computed(() => `Niveau : ${this.niveau()}, ${this.score()} sommets sur 3`);
}
