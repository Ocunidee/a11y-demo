import { Component } from '@angular/core'
import {
  AccordionContent,
  AccordionGroup,
  AccordionPanel,
  AccordionTrigger,
} from '@angular/aria/accordion'

interface FaqItem {
  question: string
  reponse: string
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
]

/**
 * Angular Aria variant of the FAQ accordion (`trip-faq.component.ts`),
 * disabled by default. `<details>`/`<summary>` is preferred for this case
 * (native, no JS needed); use this directive-based accordion only when
 * animation control or custom behaviour `<details>` cannot give is
 * actually required. Not routed anywhere.
 */
@Component({
  selector: 'app-trip-faq-aria',
  imports: [AccordionContent, AccordionGroup, AccordionPanel, AccordionTrigger],
  templateUrl: './trip-faq-aria.component.html',
  styleUrl: './trip-faq.component.css',
})
export class TripFaqAriaComponent {
  protected readonly items = FAQ_ITEMS
}
