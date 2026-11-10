import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { PresenterService } from '../core/presenter.service';
import { RouterFocusService } from '../core/router-focus.service';
import { PresenterPanelComponent } from './presenter-panel.component';
import { SiteFooterComponent } from './site-footer.component';
import { SiteHeaderComponent } from './site-header.component';
import { SkipLinkComponent } from './skip-link.component';

/**
 * Shared layout rendered for every route: skip link, header, `main`
 * landmark (the router-outlet target), footer. Also where the router
 * focus-management service (topic 5) and the presenter aids (section 5)
 * are enabled once for the whole app.
 */
@Component({
  selector: 'app-site-layout',
  imports: [RouterOutlet, SiteFooterComponent, SiteHeaderComponent, SkipLinkComponent, PresenterPanelComponent],
  templateUrl: './site-layout.component.html',
  styleUrl: './site-layout.component.css',
})
export class SiteLayoutComponent implements OnInit {
  private readonly routerFocus = inject(RouterFocusService);
  private readonly presenter = inject(PresenterService);

  ngOnInit(): void {
    this.routerFocus.enable();
    this.presenter.init();
  }
}
