import { Component, inject, OnInit } from '@angular/core'
import { RouterOutlet } from '@angular/router'

import { PresenterService } from '../core/presenter.service'
import { RouterFocusService } from '../core/router-focus.service'
import { PresenterPanelComponent } from './presenter-panel/presenter-panel.component'
import { SiteFooterComponent } from './footer/site-footer.component'
import { SiteHeaderComponent } from './header/site-header.component'

/**
 * Pas encore de lien d'évitement (point de départ de la correction live n°2,
 * voir le marqueur `TODO (live)` dans le template et SNIPPETS.md pour le
 * correctif) : l'en-tête ci-dessous compte bien plus de 25 tabulations avant
 * ce landmark, sans moyen de les contourner. La variable de référence de
 * template `#mainRef` sur `<main>` et le CSS `.skip-link` sont déjà en
 * place.
 */
@Component({
  selector: 'app-site-layout',
  imports: [RouterOutlet, SiteFooterComponent, SiteHeaderComponent, PresenterPanelComponent],
  templateUrl: './site-layout.component.html',
  styleUrl: './site-layout.component.css',
})
export class SiteLayoutComponent implements OnInit {
  private readonly routerFocus = inject(RouterFocusService)
  private readonly presenter = inject(PresenterService)

  ngOnInit(): void {
    this.routerFocus.enable()
    this.presenter.init()
  }
}
