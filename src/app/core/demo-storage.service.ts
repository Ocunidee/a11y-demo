import { Service, effect, signal } from '@angular/core';

import {
  createDefaultDemoState,
  DEMO_STORAGE_KEY,
  type PersistedDemoState,
} from './demo-storage.model';

/**
 * Owns the single versioned `sessionStorage` key shared by `BookingStateService`
 * and `FavouritesService` (see generate-demo.prompt.md section 5). Reads happen
 * once at startup; writes happen through an `effect` whenever the state
 * signal changes. All storage access is wrapped in `try/catch` so a full
 * reload during live coding never crashes the app, even with storage
 * disabled, full, or holding a corrupted/outdated value.
 */
@Service()
export class DemoStorageService {
  private readonly state = signal<PersistedDemoState>(this.readInitialState());

  /** Read-only snapshot of the persisted demo state. */
  readonly value = this.state.asReadonly();

  constructor() {
    effect(() => {
      const current = this.state();
      try {
        sessionStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(current));
      } catch {
        // Storage unavailable (private browsing, quota, etc.): the demo
        // still works in-memory for the current page view.
      }
    });
  }

  /** Replace the whole persisted state (used by booking/favourites updates). */
  update(updater: (current: PersistedDemoState) => PersistedDemoState): void {
    this.state.update(updater);
  }

  /** Clears the stored key and resets in-memory state to defaults (Alt+Shift+R). */
  reset(): void {
    try {
      sessionStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      // Ignore: falling back to in-memory defaults below is enough.
    }
    this.state.set(createDefaultDemoState());
  }

  private readInitialState(): PersistedDemoState {
    try {
      const raw = sessionStorage.getItem(DEMO_STORAGE_KEY);
      if (!raw) {
        return createDefaultDemoState();
      }
      const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
      if (parsed.version !== 1) {
        return createDefaultDemoState();
      }
      return { ...createDefaultDemoState(), ...parsed };
    } catch {
      return createDefaultDemoState();
    }
  }
}
