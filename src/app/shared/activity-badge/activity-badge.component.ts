import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

const ACTIVITY_ICONS: Record<string, string> = {
  Alpinisme: 'alpinisme_icon.svg',
  'Cascade de glace': 'cascade-de-glace_icon.svg',
  Escalade: 'escalade_icon.svg',
  'Ski de randonnée': 'ski-de-randonnee_icon.svg',
  'Via Ferrata': 'via-ferrata_icon.svg',
  'Sécurité/Autonomie': 'sécurité_icon.svg',
};

/**
 * Icon + text badge for a trip's `activite` facet (generate-demo.prompt.md
 * section 5). Never icon-only. Decorative/non-interactive: `pointer-events:
 * none` so it never intercepts clicks meant for the card's stretched link.
 */
@Component({
  selector: 'app-activity-badge',
  imports: [NgOptimizedImage],
  templateUrl: './activity-badge.component.html',
  styleUrl: './activity-badge.component.css',
})
export class ActivityBadgeComponent {
  readonly activite = input.required<string>();

  protected readonly iconFile = computed(() => ACTIVITY_ICONS[this.activite()]);
}
