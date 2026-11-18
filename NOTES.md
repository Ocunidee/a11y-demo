# Notes de présentateur·trice pour le live coding (à ne pas afficher à l'écran)

Ce fichier contient la « solution » littérale de chaque correctif en direct,
afin que les commentaires `TODO (live)` dans le code puissent rester
purement diagnostiques (ce qui est cassé + le critère WCAG/RGAA concerné)
plutôt que d'indiquer le code exact à écrire. Garder ce fichier fermé / sur
un deuxième écran pendant le talk — si les commentaires visibles à l'écran
révèlent le correctif, la démo perd son côté « en direct ».

Filet de sécurité suggéré, en plus de ce fichier : taguer/brancher chaque
étape dans git (`broken`, `fix-1-stage-a`, `fix-1-stage-b`, `fix-2`, `fix-3`)
pour pouvoir faire `git diff <etape-suivante>` ou un cherry-pick en cas de
blocage en direct, sans jamais avoir à révéler l'extrait à l'écran.

---

## Correctif 1 — `sejours.component.html` / `.ts` (titre de la carte séjour)

**Symptôme :** `<h3 (click)="openTrip(trip.id)">` fonctionne à la souris
mais n'est ni focusable ni activable au clavier, et n'est pas exposé comme
un lien.
**WCAG :** 2.1.1 Clavier, 4.1.2 Nom, rôle et valeur.
**RGAA 4.1 :** 7.1 (chaque script est-il compatible avec les technologies
d'assistance ?), 7.2 (chaque script est-il contrôlable par le clavier et
par tout dispositif de pointage ?).

**Étape A (incomplète, à but pédagogique) :** ajouter `tabindex="0"` sur le
`<h3>` plus un style `:focus-visible` dans `sejours.component.css`. Il
manque encore l'activation par Entrée/Espace et le rôle de lien — bon
moment pour montrer pourquoi « ajouter juste un tabindex » n'est pas un
vrai correctif.

**Étape B (finale) :** remplacer toute la ligne par un lien natif et
supprimer `openTrip()` :

```html
<h3><a routerLink="/sejours/{{ trip.id }}">{{ trip.nom }}</a></h3>
```

`RouterLink` est déjà importé/déclaré dans `sejours.component.ts`, donc
aucune modification d'import TypeScript n'est nécessaire — il suffit de
supprimer la méthode `openTrip()` devenue inutile.

---

## Correctif 2 — `site-layout.component.html` (lien d'évitement)

**Symptôme :** aucun moyen de contourner l'en-tête/méga-menu (bien plus de
25 tabulations) avant d'atteindre `main` sur chaque page.
**WCAG :** 2.4.1 Contournement de blocs.
**RGAA 4.1 :** 12.6 (les contenus cachés sont-ils accessibles au clavier et
compatibles avec les technologies d'assistance ?) — c'est le critère
historique des « liens d'évitement » dans le RGAA.

**Correctif :** ajouter, comme tout premier élément du template :

```html
<a class="skip-link" href="#main" (click)="$event.preventDefault(); mainRef.focus()">Aller au contenu principal</a>
```

Le gestionnaire inline évite qu'un simple fragment `#main` n'entre en
conflit avec le routeur Angular, et place le focus sur `main` via la
variable de référence de template `#mainRef` (déjà en place) plutôt qu'un
accès DOM brut. Le CSS `.skip-link` (masqué hors écran jusqu'au focus,
grand et contrasté au `:focus`) est déjà présent dans
`site-layout.component.css`. Aucune modification TypeScript nécessaire.

---

## Correctif 3 — `sejour-detail.component.html` / `.ts` (boîte de dialogue de réservation)

**Symptôme :** l'overlay `div` « fait maison » ne déplace pas le focus dans
la boîte de dialogue à l'ouverture, laisse le Tab s'échapper vers la page
derrière, et perd le focus vers `body` à la fermeture au lieu de le
restaurer sur « Réserver » (restauration volontairement absente — bon sujet
de discussion).
**WCAG :** 2.4.3 Parcours du focus, 2.1.2 Pas de piège au clavier.
**RGAA 4.1 :** 12.8 (dans chaque page web, l'ordre de tabulation est-il
cohérent ?), 12.9 (dans chaque page web, la navigation ne doit pas
contenir de piège au clavier).

**Correctif :** supprimer le bloc `@if (dialogOpen()) { <div
class="dialog-backdrop">...</div> }` et le remplacer par une `<dialog>`
native :

```html
<dialog #dlg aria-labelledby="dlg-title">
  <!-- le <h2>/<fieldset>/radios à l'intérieur restent inchangés -->
</dialog>
```

Mettre à jour les trois liaisons de bouton :
- « Réserver » → `(click)="dlg.showModal()"`
- « Annuler » → `(click)="dlg.close()"`
- « Confirmer » → `(click)="confirmDeparture(dlg)"`

`#dlg` est une simple variable de référence de template (même astuce que
`#mainRef` au correctif 2), donc aucun `viewChild`/`effect` n'est
nécessaire. Le CSS (`::backdrop`, etc.) est déjà écrit dans
`sejour-detail.component.css`.

Dans `sejour-detail.component.ts`, supprimer entièrement `dialogOpen`,
`openDialog()`, `closeDialog()` et `onBackdropKeydown()`. Modifier
`confirmDeparture()` pour qu'elle prenne l'élément de dialogue et appelle
`dlg.close()` au lieu de `this.dialogOpen.set(false)` :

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

Cela offre gratuitement le piège de focus, le focus initial et la
restauration du focus grâce à l'élément `<dialog>` natif.
