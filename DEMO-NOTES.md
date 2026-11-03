# DEMO-NOTES.md — Notes de présentation

DevFest Lyon, 4 décembre 2026 — 20 minutes, 3 correctifs live-codés sur « La Cordée démo ».

**Message clé** : la navigation au clavier est facile à tester et elle profite à tout le monde —
et il n'y a probablement que deux ou trois lignes à corriger pour passer d'une application
inaccessible au clavier à une application qui fonctionne.

**3 enseignements** :
1. Trois stratégies d'accessibilité au clavier : la gestion du focus avec la sémantique HTML,
   les liens pour contourner les blocs, et les pièges de focus dans les modales.
2. La plupart du temps, l'accessibilité = choisir le bon élément HTML ; l'ARIA et les hacks
   personnalisés ne sont qu'un dernier recours.
3. Les développeurs sont les ambassadeurs de l'accessibilité : testez au clavier, parlez-en en
   revue de code, encouragez vos équipes à en faire une habitude.

**Minutage (20 min)** : intro ~2 min · Fix 1 (focus/sémantique) ~5 min · Fix 2 (skip link) ~3 min ·
Fix 3 (dialogue) ~5 min · Onglets/accordéon (parlé uniquement) ~1 min · Q&A/outro ~4 min.

**Raccourcis présentateur** : Alt+Maj+P (afficher/masquer le panneau), Alt+Maj+R (réinitialiser
la démo — vide `sessionStorage` et recharge). Dans le panneau : compteur de Tab, numéros d'ordre
de tabulation, dernière touche, focus renforcé.

**Filet de sécurité** : si un correctif live échoue, utilisez `SNIPPETS.md` (code exact à
copier-coller) ou basculez sur le tag git `step-N-fixed` correspondant (`git checkout
step-1a-fixed` / `step-1b-fixed` / `step-2-fixed` / `step-3-fixed`).

**Outro** : l'antisèche clavier (même contenu que `CHEATSHEET.md`) est publiée sur GitHub Pages
à `https://Ocunidee.github.io/a11y-demo/antiseche` ; le QR code de la diapo de conclusion est
généré à part avec un outil externe. Seule la branche `main` (état corrigé) est déployée, jamais
les tags `broken`/`step-N-fixed`.

---

## Fix 1 — Focus et sémantique (`/sejours`)

**Point de départ** : dans chaque carte séjour, le titre est un `<h3 (click)>` — il garde sa
sémantique de titre mais n'est pas focalisable : Tab le saute, pas d'anneau de focus, pas
d'activation clavier.

**Critères** : WCAG 2.1.1, 4.1.2 — RGAA 7.1, 7.3.

### Étapes sur scène

1. Dire : « Je clique sur un titre de séjour avec la souris, ça marche. Maintenant au clavier. »
2. Appuyer sur Tab plusieurs fois en partant du haut de la liste de séjours : montrer que le
   focus saute par-dessus le titre pour aller directement au bouton favori suivant.
3. **Stage A** (correctif partiel) : ajouter `tabindex="0"` sur le `<h3>` (voir `SNIPPETS.md`),
   plus la règle CSS `:focus-visible`.
   - Résultat attendu : Tab atteint maintenant le titre, un anneau orange apparaît.
   - Appuyer sur Entrée/Espace sur le titre focalisé : rien ne se passe. Dire : « Toujours
     incomplet — il manque le rôle de lien et la gestion du clavier. »
4. **Stage B** (correctif complet) : remplacer la ligne par
   `<h3 class="trip-card-title"><a routerLink="...">{{ trip.nom }}</a></h3>`, supprimer
   `(click)`/`tabindex` et la méthode `openTrip()` devenue inutile (voir `SNIPPETS.md`).
   - Résultat attendu : Tab atteint le titre, Entrée navigue, l'anneau de focus est visible —
     tout fonctionne sans code supplémentaire.
5. Mentionner en une phrase : le lien étiré (`::after` couvrant toute la carte) et
   l'import `RouterLink` sont déjà en place, seule la ligne HTML change.

**Minutage** : ~5 min (Stage A ~2 min, Stage B ~3 min).

**Si ça échoue sur scène** : copier directement le code de `SNIPPETS.md` (section Fix 1, Stage A
puis B), ou basculer sur `step-1a-fixed`/`step-1b-fixed`.

**Réalisme de ce bug** : un titre ou une zone cliquable construite avec un gestionnaire `(click)`
sur un élément non interactif (`div`, `span`, titre) est un piège courant — ça fonctionne
parfaitement à la souris et en test visuel rapide, donc il passe souvent inaperçu en revue de
code tant que personne ne teste au clavier.

---

## Fix 2 — Lien d'évitement (header → `/sejours`)

**Point de départ** : un en-tête réaliste avec logo, méga-menu (Activités, Formats, Régions,
Équipement, Conseils), recherche, « Mon compte », « Mes favoris » — bien plus de 25 arrêts de
tabulation avant le contenu de la page, sans aucun moyen de les contourner.

**Critères** : WCAG 2.4.1 — RGAA 12.7 (lien d'évitement), voisin du 12.6 (zones de contenu).

### Étapes sur scène

1. Afficher le panneau présentateur (Alt+Maj+P) pour voir le compteur de Tab et les numéros
   d'ordre.
2. Depuis le haut de la page d'accueil, appuyer sur Tab de façon répétée en comptant à voix
   haute (ou en lisant le compteur) jusqu'à atteindre le champ de recherche : 25+ appuis.
3. Ajouter la ligne du lien d'évitement en tout premier élément du layout (voir `SNIPPETS.md`).
   - Pas de TypeScript : `#mainRef` et le CSS `.skip-link` sont déjà en place.
4. Recharger la page, appuyer une fois sur Tab : le lien « Aller au contenu principal »
   apparaît, bien visible (orange sur bleu).
5. Appuyer sur Entrée : le focus se déplace sur `<main>` (aucun anneau n'y est affiché, volontairement
   — voir plus bas ; le lien d'évitement disparaît). Un nouveau Tab atteint directement le champ
   de recherche.
   - Résultat attendu : compteur = 2 appuis au lieu de 25+.
6. Naviguer vers une autre page (ex. une fiche séjour) et refaire le test : le lien d'évitement
   doit toujours fonctionner après un changement de route.

**Minutage** : ~3 min.

**Si ça échoue sur scène** : copier la ligne exacte depuis `SNIPPETS.md` (section Fix 2), ou
basculer sur `step-2-fixed`.

**Réalisme de ce bug** : les en-têtes avec méga-menu, recherche et liens de compte sont la norme
sur les sites e-commerce/réservation — chaque ajout (section, lien) alourdit un peu plus le
nombre d'arrêts de tabulation avant le contenu, et l'absence de lien d'évitement est l'un des
oublis les plus fréquents, car invisible à l'œil et absent de la plupart des tests manuels.

---

## Fix 3 — Dialogue modal (`/sejours/:id` → bouton « Réserver »)

**Point de départ** : un dialogue « Choisir une date de départ » fait main (`div` arrière-plan +
`div` panneau), visuellement soigné, avec un groupe de boutons radio natifs pour les 5 dates de
départ et deux vrais boutons « Confirmer »/« Annuler ». Échap ferme déjà le dialogue. Manquant :
le focus n'entre pas dans le dialogue à l'ouverture, Tab peut s'échapper vers la page derrière,
et à la fermeture le focus est perdu sur `body` au lieu de revenir sur « Réserver ».

**Critères** : WCAG 2.4.3, 2.1.2 — RGAA 12.8, 12.9.

### Étapes sur scène

1. Cliquer sur « Réserver » à la souris : le dialogue s'ouvre, tout semble normal.
2. Cliquer de nouveau sur « Réserver », puis appuyer sur Tab une fois : montrer (avec le
   panneau présentateur) que le focus est allé sur un élément de la page derrière le dialogue,
   pas dans le dialogue lui-même.
3. Continuer à appuyer sur Tab : le focus se promène librement dans tout le site alors que le
   dialogue reste affiché au premier plan — un vrai piège pour un utilisateur clavier.
4. Appuyer sur Échap : le dialogue se ferme (ça marche déjà), mais le focus atterrit sur
   `body` au lieu de revenir sur « Réserver ».
5. Live fix : remplacer les deux `<div>` d'habillage par un `<dialog #dlg
   aria-labelledby="dlg-title">` natif ; « Réserver » appelle `dlg.showModal()`, « Annuler »
   appelle `dlg.close()` et « Confirmer » appelle `confirmDeparture(dlg)` (variable de
   référence de template `#dlg`, voir `SNIPPETS.md` — aucun `viewChild`/`effect` nécessaire, le
   contenu du `<fieldset>` ne change pas). Dans le `.ts` : supprimer `dialogOpen`,
   `openDialog()`, `closeDialog()` et `onBackdropKeydown()`, et faire prendre le dialogue à
   `confirmDeparture(dlg: HTMLDialogElement)`, qui appelle `dlg.close()`.
6. Refaire le test : cliquer « Réserver », Tab entre directement dans le dialogue, Tab/Shift+Tab
   restent piégés dedans, Échap ferme et rend le focus à « Réserver » — tout cela gratuitement,
   sans code supplémentaire.

**Minutage** : ~5 min (showpiece).

**Si ça échoue sur scène** : copier le code de `SNIPPETS.md` (section Fix 3), ou basculer sur
`step-3-fixed`.

**Réalisme de ce bug** : très fréquent en conditions réelles. Les modales sont souvent
construites à la main avec un `div` et un `@if`, car c'est simple à styliser et parfait à la
souris ; le `<dialog>` natif n'a une large prise en charge navigateur que depuis ~2022, donc une
grande partie du code et des tutoriels existants le précède. Le piège de focus, le focus initial
et la restauration du focus ne se voient jamais sur une capture d'écran, un test unitaire ou un
clic rapide — ils ne sont découverts qu'au clavier. Remplacer une modale de bibliothèque UI par
une version maison « juste pour ce cas » fait souvent perdre ces trois comportements. En
pratique, un vrai bug en rate généralement un ou deux sur les trois (d'où Échap qui fonctionne
déjà ici), rarement les trois à la fois — aucune statistique précise n'est avancée.

---

## Onglets et accordéon (`/sejours/:id`, déjà corrigés — ~1 min, parlé uniquement)

Pas de live coding : la logique flèches/Home/End est trop risquée à taper en direct. Montrer
rapidement (optionnel) : Tab entre une fois dans la liste d'onglets (Itinéraire / Équipement /
Avis), les flèches changent d'onglet, un nouveau Tab entre dans le panneau. Pour la FAQ,
`<details>`/`<summary>` natif, sans JavaScript.

Point à dire : avant d'ajouter un composant onglets, demandez-vous si trois sections courtes sur
une seule page ne seraient pas un meilleur choix pour les utilisateurs.

---

## Questions du public : pourquoi ce correctif, et quoi d'autre ?

### Fix 1 — titre cliquable
Pourquoi un lien natif dans le titre : focus, Entrée, rôle et nom accessible gratuitement, tout
en gardant la navigation par titres.
- **`tabindex="0"` + `role="link"` + gestionnaires `keydown`** : possible, mais réimplémente ce
  que le navigateur offre déjà (gestion d'Entrée, rôle, nom, clic milieu/nouvel onglet) — dernier
  recours seulement.
- **Envelopper toute la carte dans un `<a>`** : simple, mais un `<button>` dans un `<a>` est
  invalide, et le nom du lien devient tout le texte de la carte ; acceptable seulement si la
  carte n'a pas d'autre élément interactif.
- **Lien sur le titre seul, sans lien étiré** : valide et propre, mais seul le titre est
  cliquable.
- **Lien étiré (`::after` sur toute la carte)** : solution retenue, markup valide et carte
  entièrement cliquable ; le bouton favori a besoin de `position: relative; z-index: 1`, et
  l'anneau de focus doit rester visible.

Lien vs bouton : navigation = `<a>`, action = `<button>`. Pièges fréquents sur l'anneau de
focus : contraste trop faible, anneau coupé par `overflow: hidden`, retour visuel seulement au
survol, anneau invisible sur une photo, focus caché sous un en-tête collant (corrigé avec
`scroll-margin-top`).

### Fix 2 — lien d'évitement
Pourquoi un lien d'évitement : le WCAG 2.4.1 exige un mécanisme pour contourner les blocs
répétés.
- **Repères de structure (`<header>`, `<nav>`, `<main>`)** : aident les utilisateurs de lecteur
  d'écran, mais n'offrent aucun raccourci aux utilisateurs clavier voyants — complémentaire, pas
  un remplacement.
- **Réduire le nombre d'arrêts de tabulation** (méga-menu derrière un seul bouton, pattern menu
  bouton) : la meilleure solution à long terme ; le lien d'évitement reste un filet de sécurité
  simple.
- **Navigation par titres** : réservée aux technologies d'assistance.
- **`accesskey`** : à éviter, entre en conflit avec les raccourcis du navigateur et des
  technologies d'assistance.

Pourquoi chaque morceau du lien d'évitement
`<a class="skip-link" href="#main" (click)="$event.preventDefault(); mainRef.focus()">` :
- **`href="#main"`** : sans `href`, un `<a>` n'est pas un lien — il n'est pas dans l'ordre de
  tabulation, n'a pas le rôle de lien et Entrée ne fait rien. Avec `href`, il est focalisable et
  annoncé comme un lien, et il pointe toujours vers `id="main"` si le JavaScript échoue.
- **`$event.preventDefault()`** : `index.html` contient `<base href="/">` (devient
  `/a11y-demo/` sur GitHub Pages). Un lien contenant seulement un fragment est résolu par rapport à
  cette base, pas à l'URL courante : sur `/sejours/via-ferrata`, le navigateur irait vers `/#main`,
  une vraie navigation vers une autre URL au lieu d'un saut dans la page. Le routeur Angular
  n'intercepte que `routerLink`, pas un `href` simple, donc rien ne l'empêche — d'où
  `preventDefault()`. (Ce n'est donc pas un « conflit avec le routeur » à proprement parler, mais
  l'effet de la balise `<base>`.)
- **`mainRef.focus()`** : une fois l'action par défaut annulée, plus rien ne déplace le focus ;
  le gestionnaire s'en charge via la variable de référence de template `#mainRef` (pas d'accès DOM
  brut). Le Tab suivant atterrit alors sur le premier élément focalisable de `main`, ce qui est
  exactement le but d'un lien d'évitement (WCAG 2.4.1).
- **`tabindex="-1"` sur `<main>`** : `<main>` n'est pas focalisable nativement, et `.focus()` ne
  fait rien sur un élément non focalisable. `tabindex="-1"` le rend focalisable par script
  uniquement, sans l'ajouter à l'ordre de tabulation (un `tabindex="0"` créerait un arrêt de Tab
  inutile sur `main`). Même principe que les `<h1 tabindex="-1">` de `RouterFocusService`.
  Pas d'anneau de focus sur `main` (`main:focus { outline: none }` dans `styles.scss`) : ce n'est
  pas un contrôle, et c'est l'usage courant pour une cible de lien d'évitement ; le prochain Tab
  (et le compteur du panneau présentateur) montre où est le focus.
- **Pourquoi pas `display: none` pour masquer le lien** : cela le retirerait de l'ordre de
  tabulation ; le `.skip-link` est donc simplement placé hors écran jusqu'au focus.

En résumé : sans `href`, ce n'est pas un lien ; sans `preventDefault()`, le clic navigue vers
`/#main` ; sans `focus()`, le clic ne fait rien de visible ; sans `tabindex="-1"`, `focus()` est
sans effet.

### Fix 3 — dialogue modal
Pourquoi `<dialog>` natif + `showModal()` : arrière-plan inerte (piège de focus), Échap, focus
initial et restauration du focus sont intégrés, et le code à écrire est minime.
- **Piège + Échap + restauration à la main** : environ 25 lignes, facile à rater (Shift+Tab,
  contenu dynamique, UI du navigateur, cible de restauration retirée du DOM).
- **Angular CDK `cdkTrapFocus`/`cdkTrapFocusAutoCapture` ou Angular Aria** : utile si vous devez
  conserver une infrastructure d'overlay existante ou ne pouvez pas utiliser `<dialog>`, mais
  nécessite quand même de gérer Échap et un rôle/nom.
- **`inert` sur la page derrière + `role="dialog" aria-modal="true"` sur un `div`** : possible,
  mais la gestion du focus reste à votre charge.
- **`<dialog>` non modal (`show()`) ou `popover`** : adapté à du contenu non bloquant, pas
  quand l'utilisateur doit décider avant de continuer.
- **Une page ou un panneau en ligne plutôt qu'une modale** : souvent l'option la plus simple et
  la plus robuste — posez-vous la question avant d'ajouter une modale.

Pourquoi des boutons radio pour les 5 dates : un groupe natif dans `fieldset`/`legend` offre la
navigation aux flèches, un seul arrêt de tabulation et l'état sélectionné gratuitement ; une
listbox personnalisée ou un sélecteur de date complet ajouterait du code et du risque pour
seulement 5 options. Support navigateur : `<dialog>` natif est pris en charge par les
navigateurs actuels (Safari depuis la 15.4).

### Onglets et accordéon
Aucun élément natif pour les onglets, d'où le pattern ARIA avec roving tabindex (Tab entre une
fois dans la liste, les flèches déplacent, Home/End vont au premier/dernier).
- **`<details name="...">` groupés en exclusivité, stylés comme des onglets** : activables au
  clavier nativement, mais restent une sémantique de divulgation, pas une liste d'onglets.
- **Boutons radio + hack CSS `:checked`** : mauvaise sémantique, fragile, à éviter.
- **Liens ancre + `:target`** : pas de JavaScript, mais modifie l'URL/le défilement et n'a pas
  le modèle clavier d'une liste d'onglets.
- **Afficher les trois sections à la suite avec des liens internes** : souvent le meilleur choix
  pour les utilisateurs — demandez-vous si des onglets sont vraiment nécessaires.

Pour la FAQ, `<details>`/`<summary>` natif est préférable à un accordéon ARIA personnalisé ;
réservez l'accordéon ARIA (`button` + `aria-expanded`) aux cas nécessitant une animation ou un
comportement que `<details>` ne peut pas offrir.

### Questions générales à préparer
- **« Pourquoi ne pas juste ajouter de l'ARIA ? »** — Première règle de l'ARIA : utiliser un
  élément natif s'il existe ; l'ARIA ajoute de la sémantique, pas du comportement, il faut quand
  même implémenter la gestion du clavier.
- **« Un `tabindex` supérieur à 0 est-il parfois acceptable ? »** — Non, cela casse l'ordre de
  tabulation naturel.
- **« Est-ce que ça fonctionne avec les lecteurs d'écran ? »** — Les patterns natifs sont les
  mieux pris en charge, mais le test avec lecteur d'écran est hors du périmètre de cette démo.
