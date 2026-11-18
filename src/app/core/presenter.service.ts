import { DOCUMENT } from '@angular/common'
import { Service, inject, signal } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { filter } from 'rxjs'

import { DemoStorageService } from './demo-storage.service'

/**
 * Presenter aids : hidden by default,
 * toggled with Alt+Shift+P (not a single character key, 2.1.4), and never
 * altering the page's focus order or ARIA. Reset is Alt+Shift+R, bound here
 * and also to a visible control in the presenter panel.
 *
 * The Tab-press counter resets on every page load and is not persisted. The
 * optional high-visibility focus style is applied directly on
 * `document.activeElement` (never a floating overlay box, which would be
 * hidden behind a native `<dialog>`'s top layer while the departure dialog
 * is open). The tab-order numbers aid instead appends a single small badge
 * element into whichever container currently has focus (the open `<dialog>`
 * if any, `<body>` otherwise), so it never gets stuck behind the dialog's
 * top layer either, while still only ever existing as one DOM node.
 */
@Service()
export class PresenterService {
  private readonly document = inject(DOCUMENT)
  private readonly storage = inject(DemoStorageService)
  private readonly router = inject(Router)

  readonly panelVisible = signal(false)
  readonly tabCount = signal(0)
  readonly highVisibilityFocus = signal(false)
  readonly tabOrderNumbers = signal(false)
  readonly lastKey = signal<string | null>(null)

  private currentFocusTarget: HTMLElement | null = null
  private tabOrderBadge: HTMLElement | null = null
  private readonly tabOrderMap = new WeakMap<Element, number>()
  private tabOrderNext = 1

  init(): void {
    this.document.defaultView?.addEventListener('keydown', (event: KeyboardEvent) => {
      this.handleGlobalShortcut(event)
      this.handleTabCounter(event)
      this.lastKey.set(event.key)
    })
    this.document.addEventListener(
      'focusin',
      () => {
        this.applyHighVisibilityFocus()
        this.applyTabOrderNumber()
      },
      true,
    )
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.resetTabOrderNumbers()
    })
  }

  private handleGlobalShortcut(event: KeyboardEvent): void {
    if (!event.altKey || !event.shiftKey) {
      return
    }
    if (event.key === 'P' || event.key === 'p') {
      event.preventDefault()
      this.panelVisible.update((visible) => !visible)
    }
    if (event.key === 'R' || event.key === 'r') {
      event.preventDefault()
      this.resetDemo()
    }
  }

  private handleTabCounter(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      this.tabCount.update((count) => count + 1)
    }
  }

  toggleHighVisibilityFocus(): void {
    this.highVisibilityFocus.update((value) => !value)
    this.applyHighVisibilityFocus()
  }

  toggleTabOrderNumbers(): void {
    this.tabOrderNumbers.update((value) => !value)
    if (!this.tabOrderNumbers()) {
      this.tabOrderBadge?.remove()
      this.tabOrderBadge = null
    } else {
      this.applyTabOrderNumber()
    }
  }

  resetDemo(): void {
    this.storage.reset()
    this.document.defaultView?.location.reload()
  }

  private applyHighVisibilityFocus(): void {
    this.currentFocusTarget?.classList.remove('presenter-high-visibility-focus')
    if (!this.highVisibilityFocus()) {
      return
    }
    const active = this.document.activeElement
    if (active instanceof HTMLElement && active !== this.document.body) {
      active.classList.add('presenter-high-visibility-focus')
      this.currentFocusTarget = active
    }
  }

  /**
   * Assigns each element its first-seen-this-page Tab order number (reset on
   * every route change, see `resetTabOrderNumbers`) and shows it in a single
   * floating badge, repositioned next to whichever element currently has
   * focus. The badge is appended as a child of the focused element itself
   * (or of the nearest open `<dialog>`, falling back to `<body>`) rather
   * than a page-level overlay, so it keeps painting correctly even once a
   * native `<dialog>`'s top layer is involved (fix 3).
   */
  private applyTabOrderNumber(): void {
    if (!this.tabOrderNumbers()) {
      return
    }
    const active = this.document.activeElement
    if (!(active instanceof HTMLElement) || active === this.document.body) {
      return
    }
    let order = this.tabOrderMap.get(active)
    if (order === undefined) {
      order = this.tabOrderNext++
      this.tabOrderMap.set(active, order)
    }

    const badge = this.ensureTabOrderBadge()
    badge.textContent = String(order)

    // position: fixed badge, so viewport coordinates work regardless of
    // which container it's appended to. It still needs to be a child of the
    // open <dialog> (rather than <body>) to render above that dialog's own
    // top layer instead of being hidden behind it.
    const openDialog = this.document.querySelector('dialog[open]')
    const container = openDialog?.contains(active) ? openDialog : this.document.body
    if (badge.parentElement !== container) {
      container.appendChild(badge)
    }
    const rect = active.getBoundingClientRect()
    badge.style.top = `${rect.top - 10}px`
    badge.style.left = `${rect.left - 10}px`
  }

  private ensureTabOrderBadge(): HTMLElement {
    if (!this.tabOrderBadge) {
      const badge = this.document.createElement('span')
      badge.className = 'presenter-tab-order-badge'
      badge.setAttribute('aria-hidden', 'true')
      badge.setAttribute('data-presenter-aid', 'true')
      this.tabOrderBadge = badge
    }
    return this.tabOrderBadge
  }

  private resetTabOrderNumbers(): void {
    this.tabOrderNext = 1
    this.tabOrderBadge?.remove()
    this.tabOrderBadge = null
  }
}
