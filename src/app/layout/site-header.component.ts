import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Heavy header with logo, main navigation mega-menu, inline search toggle
 * and the "Mon compte"/"Mes favoris" links (generate-demo.prompt.md
 * section 5). Phase 1 ships the structural placeholders only; the
 * mega-menu panels, search disclosure and skip-link bypass behaviour are
 * filled in during later phases/live-coded fixes.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent {}
