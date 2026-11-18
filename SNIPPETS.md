# SNIPPETS.md

Exact copy/paste code for each live-coded fix, as a fallback if typing it live
on stage goes wrong. Each entry lists the file to edit, what's already
pre-written in the `broken` state, and the exact code to add/replace.

## Fix 1 — Focus and semantics (WCAG 2.1.1 / 2.4.7 / 2.4.11 / 4.1.2)

Files: `src/app/features/sejours/sejours.component.html`,
`sejours.component.ts`, `sejours.component.css`

Already present in `broken` (groundwork, mention in passing on stage):
- `RouterLink` is already imported from `@angular/router` and listed in the
  component's `imports` array, unused until Stage B's template line uses it
  (a harmless "not used within the template" compiler warning is expected
  until then).
- The stretched-link CSS (`.trip-card-title a::after`) and the favourite
  button's `z-index: 1` are pre-written; they activate automatically once
  Stage B's `<a>` exists — no CSS edit needed at either stage.

### Stage A — custom accessibility (still incomplete)

`sejours.component.html`, on the trip card title:

```html
<h3 class="trip-card-title" tabindex="0" (click)="openTrip(trip.id)">{{ trip.nom }}</h3>
```

`sejours.component.css`, add near `.trip-card-title`:

```css
.trip-card-title:focus-visible {
  outline: 3px solid var(--color-orange-accent);
  outline-offset: 3px;
  border-radius: 2px;
}
```

Result: Tab reaches the title and shows a ring, but Enter/Space do nothing
and there is no link role — still incomplete on purpose.

### Stage B — proper semantics

`sejours.component.html`, replace the `<h3>` line:

```html
<h3 class="trip-card-title"><a routerLink="/sejours/{{ trip.id }}">{{ trip.nom }}</a></h3>
```

`sejours.component.ts`: delete the `openTrip()` method entirely (no longer
called; `Router` itself stays imported/injected, still used by
`setFilter()`).

No CSS change needed: the stretched-link rule and the Stage A
`:focus-visible` rule are left as-is (the latter becomes unused dead code
once the native `<a>` picks up the app-wide `:focus-visible` style from
`styles.scss`, which is harmless and avoids an extra CSS edit).

## Fix 2 — Skip link / bypass blocks (WCAG 2.4.1)

File: `src/app/layout/site-layout.component.html`

Already present in `broken`:
- The `#mainRef` template reference variable on `<main>`.
- The `.skip-link` CSS in `site-layout.component.css` (hidden off-screen
  until focused, large/high-contrast orange-on-deep-blue on `:focus`).

Add this single line as the very first element, before `<app-site-header />`:

```html
<a class="skip-link" href="#main" (click)="$event.preventDefault(); mainRef.focus()">Aller au contenu principal</a>
```

No TypeScript change needed: the inline event binding statement
(`$event.preventDefault(); mainRef.focus()`) prevents the plain `#main`
fragment from fighting the Angular router, and `mainRef.focus()` moves focus
to `<main>` via the pre-wired template reference variable.

## Fix 3 — Modal dialog (WCAG 2.1.2 / 2.4.3)

Files: `src/app/features/sejour-detail/sejour-detail.component.html`,
`sejour-detail.component.ts`, `sejour-detail.component.css`

Already present in `broken` (pre-written, not typed live):
- `dialog` / `dialog::backdrop` / `dialog fieldset` CSS, reusing the current
  `.dialog-backdrop`/`.dialog-panel` visual values (sizing, radius, shadow,
  overlay colour). The old selectors are left in place, unused dead CSS once
  Stage B lands.

Not required for the fix (optional nice-to-haves, skip on stage): closing
on backdrop click, and an explicit `autofocus` on the first radio — a
`showModal()`-opened `<dialog>` with no `autofocus` already focuses the
dialog itself, so the very next Tab already lands inside it.

### Stage B — replace the hand-rolled overlay with a native `<dialog>`

No `viewChild`/`effect` needed: `#dlg` is a plain template reference
variable (same trick as fix 2's `#mainRef`), visible anywhere in this
template, so it can be called directly from the "Réserver" button above the
dialog and from the dialog's own buttons.

`sejour-detail.component.html`:

Update the "Réserver" button:

```html
<button type="button" class="button button--primary" (click)="dlg.showModal()">
  Réserver
</button>
```

Delete the `@if (dialogOpen())` and the `<div class="dialog-backdrop" ...>`
/ `<div class="dialog-panel" ...>` opening tags, and their two matching
closing `</div></div>`, replacing them with:

```html
<dialog #dlg aria-labelledby="dlg-title">
  ...
</dialog>
```

(the `<h2>`, `<fieldset>` and radios in between stay unchanged) and update
the two dialog buttons:

```html
<button type="button" class="button button--secondary" (click)="dlg.close()">Annuler</button>
<button type="button" class="button button--primary" (click)="confirmDeparture(dlg)">Confirmer</button>
```

`sejour-detail.component.ts`: delete the `dialogOpen` signal and the
`openDialog()` / `closeDialog()` / `onBackdropKeydown()` methods entirely,
and update `confirmDeparture()`:

```ts
confirmDeparture(dlg: HTMLDialogElement): void {
  if (!this.trip || !this.selectedDeparture()) {
    return
  }
  this.bookingState.selectTrip(this.trip.id)
  this.bookingState.selectDeparture(this.selectedDeparture()!)
  dlg.close()
  this.router.navigateByUrl('/reservation')
}
```

Result with no extra code: content outside the dialog becomes inert (focus
trap), Escape closes it, focus moves into the dialog on open, and focus
returns to "Réserver" on close — all for free from the native `<dialog>` +
`showModal()`.
