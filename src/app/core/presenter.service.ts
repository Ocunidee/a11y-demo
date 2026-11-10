import { DOCUMENT } from '@angular/common';
import { Service, inject, signal } from '@angular/core';

import { DemoStorageService } from './demo-storage.service';

/**
 * Presenter aids (generate-demo.prompt.md section 5): hidden by default,
 * toggled with Alt+Shift+P (not a single character key, 2.1.4), and never
 * altering the page's focus order or ARIA. Reset is Alt+Shift+R, bound here
 * and also to a visible control in the presenter panel.
 *
 * The Tab-press counter resets on every page load and is not persisted. The
 * optional high-visibility focus style is applied directly on
 * `document.activeElement` (never a floating overlay box, which would be
 * hidden behind a native `<dialog>`'s top layer while the departure dialog
 * is open).
 */
@Service()
export class PresenterService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(DemoStorageService);

  readonly panelVisible = signal(false);
  readonly tabCount = signal(0);
  readonly highVisibilityFocus = signal(false);
  readonly lastKey = signal<string | null>(null);

  private currentFocusTarget: HTMLElement | null = null;

  init(): void {
    this.document.defaultView?.addEventListener('keydown', (event: KeyboardEvent) => {
      this.handleGlobalShortcut(event);
      this.handleTabCounter(event);
      this.lastKey.set(event.key);
    });
    this.document.addEventListener(
      'focusin',
      () => {
        this.applyHighVisibilityFocus();
      },
      true,
    );
  }

  private handleGlobalShortcut(event: KeyboardEvent): void {
    if (!event.altKey || !event.shiftKey) {
      return;
    }
    if (event.key === 'P' || event.key === 'p') {
      event.preventDefault();
      this.panelVisible.update((visible) => !visible);
    }
    if (event.key === 'R' || event.key === 'r') {
      event.preventDefault();
      this.resetDemo();
    }
  }

  private handleTabCounter(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      this.tabCount.update((count) => count + 1);
    }
  }

  toggleHighVisibilityFocus(): void {
    this.highVisibilityFocus.update((value) => !value);
    this.applyHighVisibilityFocus();
  }

  resetDemo(): void {
    this.storage.reset();
    this.document.defaultView?.location.reload();
  }

  private applyHighVisibilityFocus(): void {
    this.currentFocusTarget?.classList.remove('presenter-high-visibility-focus');
    if (!this.highVisibilityFocus()) {
      return;
    }
    const active = this.document.activeElement;
    if (active instanceof HTMLElement && active !== this.document.body) {
      active.classList.add('presenter-high-visibility-focus');
      this.currentFocusTarget = active;
    }
  }
}
