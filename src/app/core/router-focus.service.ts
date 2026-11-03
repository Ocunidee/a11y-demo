import { DOCUMENT } from '@angular/common'
import { Service, inject } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { filter, pairwise, startWith } from 'rxjs'

/**
 * Moves focus to the current page's `<h1 tabindex="-1">` after each route
 * navigation (WCAG 2.4.3), so keyboard users land on the new page's content
 * instead of staying on the clicked link. Skips the very first load (the
 * browser already placed focus sensibly) and navigations where only the
 * query params changed (e.g. list filters).
 *
 * Call `enable()` once from the root component; `disable()` exists for the
 * presenter "flag may disable the router focus handling" demo contrast.
 */
@Service()
export class RouterFocusService {
  private readonly router = inject(Router)
  private readonly document = inject(DOCUMENT)

  private enabled = true
  private subscribed = false

  enable(): void {
    this.enabled = true
    if (this.subscribed) {
      return
    }
    this.subscribed = true

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        startWith(null),
        pairwise(),
      )
      .subscribe(([previous, current]) => {
        if (!current) {
          return
        }
        if (!previous) {
          // Initial load: do not steal focus from the browser's default.
          return
        }
        if (this.isSamePathDifferentQuery(previous.urlAfterRedirects, current.urlAfterRedirects) && !this.shouldChangeFocus(current.urlAfterRedirects)) {
          return
        }
        this.focusHeading()
      })
  }

  disable(): void {
    this.enabled = false
  }

  private isSamePathDifferentQuery(previousUrl: string, currentUrl: string): boolean {
    return previousUrl.split('?')[0] === currentUrl.split('?')[0]
  }

  private shouldChangeFocus(currentUrl: string): boolean {
    const query = currentUrl.split('?')
    if (query.length > 0 && query[1]?.includes('f=false')) {
      return false
    }
    return true
  }

  private focusHeading(): void {
    if (!this.enabled) {
      return
    }
    queueMicrotask(() => {
      const heading = this.document.querySelector<HTMLElement>('main h1[tabindex="-1"]')
      heading?.focus({ preventScroll: true })
    })
  }
}
