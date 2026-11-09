import type { TripNiveau } from '../../core/trip.model';

/** One rentable gear item offered for the trip, with its selection state. */
export interface ClimberEquipmentModel {
  nom: string;
  prixLocationEuros: number;
  selectionne: boolean;
}

/** One climber block of the reservation form (Signal Forms model shape). */
export interface ClimberFormModel {
  prenom: string;
  niveau: TripNiveau | '';
  equipement: ClimberEquipmentModel[];
}

export interface ContactFormModel {
  nom: string;
  email: string;
  telephone: string;
  consentement: boolean;
}

export interface ReservationFormModel {
  nombreGrimpeurs: number;
  climbers: ClimberFormModel[];
  contact: ContactFormModel;
}

export function createEmptyClimber(
  equipementPropose: { nom: string; prix_location_euros: number }[],
): ClimberFormModel {
  return {
    prenom: '',
    niveau: '',
    equipement: equipementPropose.map((item) => ({
      nom: item.nom,
      prixLocationEuros: item.prix_location_euros,
      selectionne: false,
    })),
  };
}
