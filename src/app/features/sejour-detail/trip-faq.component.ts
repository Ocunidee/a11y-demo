import { Component } from '@angular/core';

interface FaqItem {
  question: string;
  reponse: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quel niveau faut-il ?',
    reponse:
      'Le niveau indiqué sur la fiche séjour est un minimum recommandé. En cas de doute, contacte-nous avant de réserver.',
  },
  {
    question: 'Que faut-il apporter ?',
    reponse:
      "La liste du matériel personnel te sera envoyée après ta réservation. Le matériel technique listé dans l'onglet Équipement peut être loué sur place.",
  },
  {
    question: "Conditions d'annulation",
    reponse:
      "Annulation gratuite jusqu'à 30 jours avant le départ. Au-delà, des frais peuvent s'appliquer selon les conditions du prestataire.",
  },
];

/**
 * FAQ accordion on the trip detail page, shipped already fixed (topic 4).
 * Uses native `<details>`/`<summary>`: no JavaScript, keyboard-operable by
 * default (Enter/Space toggles, Tab lands once per item). Fits the
 * "semantic HTML first" message shared with fix 1/2/3.
 */
@Component({
  selector: 'app-trip-faq',
  templateUrl: './trip-faq.component.html',
  styleUrl: './trip-faq.component.css',
})
export class TripFaqComponent {
  protected readonly items = FAQ_ITEMS;
}
