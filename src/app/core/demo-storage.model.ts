import type { TripNiveau } from './trip.model';

export interface PersistedClimber {
  id: string;
  prenom: string;
  niveau: TripNiveau | null;
  equipementSelectionne: string[];
}

export interface PersistedContact {
  nom: string;
  email: string;
  telephone: string;
  consentement: boolean;
}

export interface PersistedBookingState {
  tripId: string | null;
  departureDate: string | null;
  dialogOpen: boolean;
  selectedTab: string | null;
  climbers: PersistedClimber[];
  contact: PersistedContact;
  confirmed: boolean;
}

/** Shape persisted under the single versioned `sessionStorage` key. */
export interface PersistedDemoState {
  version: 1;
  booking: PersistedBookingState;
  favourites: string[];
}

export const DEMO_STORAGE_KEY = 'alpine-a11y-demo:v1';

export function createDefaultDemoState(): PersistedDemoState {
  return {
    version: 1,
    booking: {
      tripId: null,
      departureDate: null,
      dialogOpen: false,
      selectedTab: null,
      climbers: [],
      contact: { nom: '', email: '', telephone: '', consentement: false },
      confirmed: false,
    },
    favourites: [],
  };
}
