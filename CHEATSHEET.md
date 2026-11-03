# Cheatsheet accessibilité clavier

Testez votre site au clavier et corrigez les pièges les plus courants.

## Test rapide

1. Débranchez (ou ignorez) la souris.
2. Appuyez sur **Tab** pour parcourir toute la page : chaque élément interactif doit être atteint, dans un ordre logique.
3. Vérifiez qu'un **focus visible** (contour net) apparaît toujours sur l'élément actif.
4. Testez **Entrée**/**Espace** sur les liens et boutons, **Échap** pour fermer une modale, les **flèches** sur les composants qui s'y prêtent (onglets, menus, bouton radio, select).
5. Changez de page/route : le focus doit repartir d'un point logique (pas resté sur l'ancien lien, pas perdu sur `body`).
6. Ouvrez une modale : le focus doit y entrer, y rester piégé, puis revenir à l'élément qui l'a ouverte à la fermeture.

## Pièges fréquents

| Le piège | Sa conséquence | Le correctif | Référence WCAG |
|---|---|---|---|
| `div`/`span`/titre cliquable sans clavier | Tab saute l'élément, aucune activation possible | Utiliser un `<a>` ou `<button>` natif | 2.1.1, 4.1.2 |
| Focus absent ou peu contrasté | L'utilisateur clavier ne sait plus où il est | `:focus-visible` avec un contour net (3:1 minimum) | 2.4.7, 1.4.11 |
| `outline: none` sans remplacement | Supprime le seul repère visuel du focus | Ne jamais retirer l'outline sans fournir un style de focus équivalent | 2.4.7 |
| `tabindex` positif (`1`, `2`, ...) | Casse l'ordre naturel de tabulation | `tabindex="0"` (focalisable) ou `-1` (focus programmatique), jamais plus | 2.4.3 |
| Pas de lien d'évitement | L'utilisateur reparcourt tout l'en-tête à chaque page | Lien « Aller au contenu principal » en premier élément | 2.4.1 |
| Modale sans piège de focus / focus initial / restauration | Le clavier s'échappe derrière la modale, ou perd sa position à la fermeture | `<dialog>` natif + `showModal()` : tout est inclus | 2.1.2, 2.4.3 |
| Focus perdu au changement de route ou au retrait d'un élément | L'utilisateur clavier doit tout reparcourir depuis `body` | Focaliser le `<h1>` de la nouvelle page (ou `main`) | 2.4.3 |
| Interactions seulement au survol (`:hover`) | Inaccessibles au clavier | Dupliquer avec `:focus`/`:focus-within` | 2.1.1 |
| Pièges de focus (impossible de sortir d'une zone) | L'utilisateur reste bloqué | Vérifier Tab et Shift+Tab sur tout composant personnalisé | 2.1.2 |
| Label = `placeholder` uniquement | Disparaît à la saisie, non garanti lu par tous les lecteurs d'écran | `<label for="...">` visible et persistant | 1.3.1, 3.3.2 |
| Erreur non liée à son champ | Impossible de savoir quel champ corriger | `aria-describedby` + `aria-invalid="true"` | 3.3.1, 4.1.2 |
| Widget personnalisé sans gestion des flèches (onglets, menus, listes) | Comportement clavier attendu absent | Suivre le pattern WAI-ARIA (roving tabindex, flèches, Home/End) | 2.1.1, 4.1.2 |
| Raccourcis sur une seule touche sans possibilité de désactivation | Peut déclencher des actions involontaires (lecteurs d'écran, dictée) | Exiger un modificateur (Alt/Ctrl) ou permettre la désactivation | 2.1.4 |

## Choisir le bon élément (natif d'abord)

| Besoin | Élément natif |
|---|---|
| Navigation (changer de page/ancre) | `<a href="...">` |
| Action (déclencher un traitement) | `<button>` |
| Fenêtre modale | `<dialog>` + `showModal()` |
| Contenu à révéler/masquer | `<details>`/`<summary>` |
| Choix groupés (un seul possible) | `<fieldset>`/`<legend>` + `<input type="radio">` |
| Zone de focus programmatique | `tabindex="-1"` + `.focus()` |

## Astuces

- **Première règle de l'ARIA** : utilisez un élément natif s'il existe. L'ARIA ajoute de la sémantique, pas de comportement — vous devrez quand même gérer le clavier vous-même.
- `:focus-visible` plutôt que `:focus` : évite un contour disgracieux au clic tout en le gardant au clavier.
- `tabindex="-1"` : rend un élément focalisable par script sans l'ajouter à l'ordre de tabulation naturel (ex. `<h1>` après un changement de route).
- `inert` : rend un sous-arbre du DOM (et son contenu) temporairement invisible au clavier et aux lecteurs d'écran, utile en complément d'une modale.
- `scroll-margin-top` : évite qu'un en-tête collant (`sticky`) cache l'élément focalisé.
- **Angular** : `Router` propose une gestion du focus après navigation ; les blocs `@for` peuvent perdre le focus si les éléments sont recréés (vérifiez les `track`) ; Signal Forms relie nativement erreurs et champs ; le CDK/Angular Aria (`cdkTrapFocus`, etc.) complètent les cas où le natif ne suffit pas.

## Pour aller plus loin

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.2 (quick reference)](https://www.w3.org/WAI/WCAG22/quickref/)
- [MDN Web Docs – Accessibilité](https://developer.mozilla.org/fr/docs/Web/Accessibility)
- [Angular – Accessibilité](https://angular.dev/best-practices/a11y)
- Dépôt de cette démo : https://github.com/Ocunidee/a11y-demo
