import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { RouterFocusService } from '../core/router-focus.service';
import { SiteFooterComponent } from './site-footer.component';
import { SiteHeaderComponent } from './site-header.component';
import { SkipLinkComponent } from './skip-link.component';

/**
 * Shared layout rendered for every route: skip link, header, `main`
 * landmark (the router-outlet target), footer. Also where the router
 * focus-management service (topic 5) is enabled once for the whole app.
 */
@Component({
  selector: 'app-site-layout',
  imports: [RouterOutlet, SiteFooterComponent, SiteHeaderComponent, SkipLinkComponent],
  templateUrl: './site-layout.component.html',
})
export class SiteLayoutComponent implements OnInit {
  private readonly routerFocus = inject(RouterFocusService);

  ngOnInit(): void {
    this.routerFocus.enable();
  }
}
