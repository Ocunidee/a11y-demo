import { Component, inject } from '@angular/core';

import { PresenterService } from '../core/presenter.service';

/**
 * Presenter aids panel: tab-press counter, key-press visualiser, and a
 * high-visibility focus toggle. Hidden by default, shown with Alt+Shift+P.
 * Excluded from AXE scans/e2e via `[hidden]`/`aria-hidden` plus the
 * `data-presenter-aid` attribute the tests filter on, per
 * generate-demo.prompt.md section 5.
 */
@Component({
  selector: 'app-presenter-panel',
  templateUrl: './presenter-panel.component.html',
  styleUrl: './presenter-panel.component.css',
  host: {
    'data-presenter-aid': 'true',
  },
})
export class PresenterPanelComponent {
  protected readonly presenter = inject(PresenterService);
}
