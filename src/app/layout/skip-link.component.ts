import { Component } from '@angular/core';

/**
 * Bypass-blocks link (WCAG 2.4.1), live-coded as "fix 2" in the talk.
 * Phase 1 ships the final, already-fixed version so the rest of the app
 * (and its e2e tests) can rely on it; the broken (absent) state is
 * reintroduced only on the `step-2-broken` git tag during later phases.
 */
@Component({
  selector: 'app-skip-link',
  templateUrl: './skip-link.component.html',
  styleUrl: './skip-link.component.css',
})
export class SkipLinkComponent {
  focusMain(event: MouseEvent): void {
    // Avoid a plain #main fragment fighting the Angular router.
    event.preventDefault();
    document.getElementById('main')?.focus();
  }
}
