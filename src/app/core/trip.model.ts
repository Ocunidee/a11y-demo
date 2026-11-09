export interface TripImage {
  fichier: string;
  alt: string;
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
  avis: TripAvis[];
  departs: TripDepart[];
}

export interface TripsDataFile {
  _readme?: string;
  trips: Trip[];
}
