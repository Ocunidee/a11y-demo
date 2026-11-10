import { Component } from '@angular/core';

/**
 * Small text+colour "Nouveau" badge (generate-demo.prompt.md section 5):
 * conveyed by visible text, never colour alone.
 */
@Component({
  selector: 'app-nouveau-badge',
  template: `<span class="nouveau-badge">Nouveau</span>`,
  styleUrl: './nouveau-badge.component.css',
})
export class NouveauBadgeComponent {}
