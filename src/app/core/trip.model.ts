export interface TripImage {
  fichier: string;
  alt: string;
  /**
   * Optional CSS `object-position` value (e.g. `"center"`, `"top"`,
   * `"50% 30%"`) used to fine-tune the `object-fit: cover` crop on source
   * photos with inconsistent dimensions/framing (generate-demo.prompt.md
   * section 6). Defaults to `"center"` when omitted.
   */
  position?: string;
}

export interface TripEquipementItem {
  nom: string;
  prix_location_euros: number;
}

export interface TripAvis {
  auteur: string;
  note: number;
  commentaire: string;
}

export interface TripDepart {
  date: string;
  places_restantes: number;
  prix: number;
  complet: boolean;
}

export type TripNiveau = 'Débutant' | 'Intermédiaire' | 'Confirmé';

/**
 * Trip detail page photo grid variants (see sejour-detail.component.css):
 * `grid` (default) is the current 2-column/2-row layout with a tall main
 * photo on the left; `row` is a single row, 3 columns (`3fr 1fr 1fr`).
 */
export type TripPhotoLayout = 'grid' | 'row';

export interface Trip {
  id: string;
  nom: string;
  activite: string;
  region: string;
  format: string;
  niveau: TripNiveau;
  duree_jours: number;
  prix_euros: number;
  nouveaute: boolean;
  description: string;
  itineraire: string[];
  equipement_propose: TripEquipementItem[];
  images: TripImage[];
  /**
   * Photo grid variant for the trip detail page. Defaults to `"grid"` when
   * omitted.
   */
  photo_layout?: TripPhotoLayout;
  /**
   * `fichier` of the `images` entry to use as the main/first photo in the
   * trip detail page grid. Defaults to `images[0]` when omitted or when the
   * filename does not match any entry.
   */
  image_principale?: string;
  avis: TripAvis[];
  departs: TripDepart[];
}

export interface TripsDataFile {
  _readme?: string;
  trips: Trip[];
}
