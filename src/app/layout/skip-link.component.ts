import { Component } from '@angular/core';

/**
 * Bypass-blocks link (WCAG 2.4.1), live-coded as "fix 2" in the talk.
 * Ships here in its final, already-fixed version so the rest of the app
 * (and its e2e tests) can rely on it while the remaining phases are built;
 * it will be removed (along with fix 1's native link and fix 3's native
 * `<dialog>`) when the single combined `broken` git tag is cut, then
 * reintroduced as part of `step-2-fixed` during the live-fix tagging phase.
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
