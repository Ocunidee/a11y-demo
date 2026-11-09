import { Service, computed, inject } from '@angular/core';

import { DemoStorageService } from './demo-storage.service';

/**
 * Tracks the locally persisted set of favourite trip ids, independent of
 * `BookingStateService` (single-responsibility split called out in the
 * prompt). Backs the header's "Mes favoris" link and each trip card's
 * favourite toggle button.
 */
@Service()
export class FavouritesService {
  private readonly storage = inject(DemoStorageService);

  readonly ids = computed(() => this.storage.value().favourites);

  isFavourite(tripId: string): boolean {
    return this.ids().includes(tripId);
  }

  toggle(tripId: string): void {
    this.storage.update((state) => {
      const isFavourite = state.favourites.includes(tripId);
      const favourites = isFavourite
        ? state.favourites.filter((id) => id !== tripId)
        : [...state.favourites, tripId];
      return { ...state, favourites };
    });
  }
}
