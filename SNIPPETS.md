# SNIPPETS.md

Code exact à copier-coller pour chaque correctif live, en filet de sécurité si la
saisie en direct sur scène tourne mal. Chaque entrée indique le fichier à modifier,
ce qui est déjà pré-écrit dans l'état `broken`, et le code exact à ajouter/remplacer.

Filet de sécurité, en plus de ce fichier : chaque étape est taguée dans git (`broken`,
`step-1a-fixed`, `step-1b-fixed`, `step-2-fixed`, `step-3-fixed`).

## Fix 1 — Focus et sémantique (WCAG 2.1.1 / 2.4.7 / 2.4.11 / 4.1.2)

**Symptôme :** `<h3 (click)="openTrip(trip.id)">` fonctionne à la souris mais n'est ni
focalisable ni activable au clavier, et n'est pas exposé comme un lien.
**WCAG :** 2.1.1 Clavier, 4.1.2 Nom, rôle et valeur ; 2.4.7 Focus visible et 2.4.11 Focus
non masqué (minimum) pour l'anneau de focus (Stage A) et le défilement sous l'en-tête collant.
**RGAA 4.1 :** 7.1 (chaque script est-il, si nécessaire, compatible avec les technologies
d'assistance ?), 7.3 (chaque script est-il contrôlable par le clavier et par tout dispositif
de pointage ?).

Fichiers : `src/app/features/sejours/sejours.component.html`,
`sejours.component.ts`, `sejours.component.css`

Déjà présent dans `broken` (préparation, à mentionner en passant sur scène) :
- `RouterLink` est déjà importé depuis `@angular/router` et listé dans le tableau
  `imports` du composant, inutilisé jusqu'à ce que la ligne de template du Stage B s'en
  serve (un avertissement de compilation inoffensif « not used within the template » est
  attendu jusque-là).
- Le CSS du lien étiré (`.trip-card-title a::after`), l'anneau de focus autour de la carte
  entière (`.trip-card:has(.trip-card-title a:focus-visible)`) et le `z-index: 1` du bouton
  favori sont pré-écrits ; ils s'activent automatiquement dès que le `<a>` du Stage B
  existe — aucune modification CSS n'est nécessaire, ni au Stage A ni au Stage B.

### Stage A — accessibilité « maison » (encore incomplète)

`sejours.component.html`, sur le titre de la carte séjour :

```html
<h3 class="trip-card-title" tabindex="0" (click)="openTrip(trip.id)">{{ trip.nom }}</h3>
```

`sejours.component.css`, à ajouter près de `.trip-card-title` (ligne 125) :

```css
.trip-card-title:focus-visible {
  outline: 3px solid var(--color-orange-accent);
  outline-offset: 3px;
  border-radius: 2px;
}
```

Résultat : Tab atteint le titre et affiche un anneau, mais Entrée/Espace ne font rien
et il n'y a pas de rôle de lien (le comportement clavier ne serait de toute façon pas
ajouté) — volontairement encore incomplet.
Bon moment pour montrer pourquoi « ajouter juste un tabindex » n'est pas un vrai correctif.

### Stage B — sémantique correcte

`sejours.component.html`, remplacer la ligne `<h3>` :

```html
<h3 class="trip-card-title"><a [routerLink]="['/sejours', trip.id]">{{ trip.nom }}</a></h3>
```

`sejours.component.ts` : supprimer entièrement la méthode `openTrip()` (elle n'est plus
appelée ; `Router` reste importé/injecté, il sert encore dans `setFilter()`).

Aucun changement CSS nécessaire : la règle du lien étiré, l'anneau de focus de la carte et
la règle `:focus-visible` du Stage A restent telles quelles (cette dernière devient du code
mort, inoffensif, une fois le `<h3>` remplacé par le `<a>` natif).

## Fix 2 — Lien d'évitement / contournement de blocs (WCAG 2.4.1)

Fichier : `src/app/layout/site-layout.component.html`

**Symptôme :** aucun moyen de contourner l'en-tête/méga-menu (bien plus de 25 appuis sur
Tab) avant d'atteindre `main` sur chaque page.
**WCAG :** 2.4.1 Contournement de blocs.
**RGAA 4.1 :** 12.7 (dans chaque page web, un lien d'évitement ou d'accès rapide à la zone
de contenu principal est-il présent ?), le critère du lien d'évitement ; 12.6 (les zones de
regroupement de contenus présentes dans plusieurs pages peuvent-elles être atteintes ou
évitées ?) est le critère voisin, également servi par les repères `<header>`/`<nav>`/`<main>`.

Déjà présent dans `broken` :
- La variable de référence de template `#mainRef` sur `<main>`.
- Le CSS `.skip-link` dans `site-layout.component.css` (masqué hors écran jusqu'au focus,
  grand et très contrasté, orange sur bleu profond, au `:focus`).

Ajouter cette unique ligne comme tout premier élément, avant `<app-site-header />` :

```html
<a class="skip-link" href="#main" (click)="$event.preventDefault(); mainRef.focus()">Aller au contenu principal</a>
```

Aucun changement TypeScript nécessaire : l'instruction de liaison d'événement inline
(`$event.preventDefault(); mainRef.focus()`) évite que le simple fragment `#main`, résolu par
rapport au `<base href>`, ne provoque une navigation vers `/#main`, et `mainRef.focus()` place le
focus sur `<main>` (rendu focalisable par `tabindex="-1"`) via la variable de référence de
template déjà câblée. Explication détaillée dans `DEMO-NOTES.md` (Questions du public, Fix 2).

## Fix 3 — Dialogue modal (WCAG 2.1.2 / 2.4.3)

Fichiers : `src/app/features/sejour-detail/sejour-detail.component.html`,
`sejour-detail.component.ts`, `sejour-detail.component.css`

**Symptôme :** l'overlay `div` « fait maison » ne déplace pas le focus dans le dialogue à
l'ouverture, laisse Tab s'échapper vers la page derrière, et envoie le focus sur `body` à la
fermeture au lieu de le restaurer sur « Réserver » (restauration volontairement absente —
bon sujet de discussion).
**WCAG :** 2.4.3 Parcours du focus, 2.1.2 Pas de piège au clavier.
**RGAA 4.1 :** 12.8 (dans chaque page web, l'ordre de tabulation est-il cohérent ?), 12.9
(dans chaque page web, la navigation ne doit pas contenir de piège au clavier : cette règle
est-elle respectée ?).

Déjà présent dans `broken` (pré-écrit, pas tapé en live) :
- Le CSS `dialog` / `dialog::backdrop` / `dialog fieldset`, qui reprend les valeurs visuelles
  actuelles de `.dialog-backdrop`/`.dialog-panel` (taille, rayon, ombre, couleur de
  l'overlay). Les anciens sélecteurs restent en place, et deviennent du CSS mort inutilisé
  une fois le Stage B appliqué.

Non nécessaire pour le correctif (bonus facultatifs, à sauter sur scène) : fermeture au clic
sur l'arrière-plan, et un `autofocus` explicite sur le premier bouton radio — un `<dialog>`
ouvert avec `showModal()` sans `autofocus` donne déjà le focus au dialogue lui-même, donc le
prochain Tab arrive déjà à l'intérieur.

### Remplacer l'overlay fait maison par un `<dialog>` natif

Pas besoin de `viewChild`/`effect` : `#dlg` est une simple variable de référence de template
(même astuce que `#mainRef` du fix 2), visible partout dans ce template, donc appelable
directement depuis le bouton « Réserver » placé au-dessus du dialogue et depuis les boutons
du dialogue lui-même.

`sejour-detail.component.html` :

Supprimer le `@if (dialogOpen())` et les balises ouvrantes `<div class="dialog-backdrop" ...>`
/ `<div class="dialog-panel" ...>`, ainsi que leurs deux `</div></div>` fermants, et les
remplacer par :

```html
<dialog #dlg aria-labelledby="dlg-title">
  ...
</dialog>
```

Modifier le bouton « Réserver » (ligne 35) :

```html
<button type="button" class="button button--primary" (click)="dlg.showModal()">
  Réserver
</button>
```

Puis modifier les deux boutons du dialogue :

```html
<button type="button" class="button button--secondary" (click)="dlg.close()">Annuler</button>
<button type="button" class="button button--primary" (click)="confirmDeparture(dlg)">Confirmer</button>
```

`sejour-detail.component.ts` : supprimer entièrement le signal `dialogOpen` et les méthodes
`openDialog()` / `closeDialog()` / `onBackdropKeydown()`, puis modifier `confirmDeparture()` :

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

Résultat sans code supplémentaire : le contenu hors du dialogue devient inerte (piège de
focus), Échap le ferme, le focus entre dans le dialogue à l'ouverture et revient sur
« Réserver » à la fermeture — le tout gratuitement grâce au `<dialog>` natif +
`showModal()`.
