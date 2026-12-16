# Roadmap : socle du portfolio (Astro + FR/EN + qualité)

> **Document vivant.** À relire au début de chaque lot et à mettre à jour à la fin de chaque lot : cocher ce qui est fait, noter la PR, ajuster le reste. Si une session s'arrête en cours de route, l'état réel doit pouvoir se reconstruire à partir de ce fichier + `git log`.
>
> Étude complète et justification des choix : [ETUDE-SITE.md](ETUDE-SITE.md)

**Dernière mise à jour :** 2026-12-16 : quality gates et Phase 6 mergés (PR #59 à #74), SakOS et l'atlas ajoutés aux projets, performance mobile à 90 partout. Restent dans les issues : #40 et #41 (chat), #27 (contexte des métriques, à trancher par Anass), #28 (logo WeSave).

---

## ▶ Prochaine étape

**Projet en pause.** Tout ce qui reste est dans les [issues GitHub](https://github.com/anassasrir/anassasrir.github.io/issues). Pour reprendre : lot 7e, l'éval du chat (#41), qui mesurera l'amélioration du choix des extraits (#40).

---

## Décisions prises

| Date       | Décision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-03 | Migration vers **Astro** (statique, déployé sur GitHub Pages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2026-12-03 | **FR + EN dès le départ** : FR à `/`, EN à `/en/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2026-12-03 | Outillage : lint/format + Playwright E2E/a11y + CI avec quality gates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-12-03 | Gestionnaire de paquets : **pnpm**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2026-12-03 | Commits **conventionnels et atomiques** (un changement logique par commit)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-12-03 | Pas de SPA : on garde un HTML statique par page (meilleur pour le SEO que la référence brandonv.fr)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2026-12-03 | Logos d'entreprises : versions officielles (SVG, ou PNG 512 px sur tuile)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-12-03 | Activité GitLab affichée seulement pour Anatec (pas de données pour les anciens postes) ; les anciens postes mettent en avant leurs résultats chiffrés                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-12-03 | **L'accueil reste le hub de liens (format Linktree)** : sa barre n'affiche que le logo, le QR et la recherche, ses gros boutons menant déjà à chaque page ; la barre complète sert les sous-pages. Le logo réel (monogramme AA) remplace « AA Anass Asrir »                                                                                                                                                                                                                                                                                                                                                          |
| 2026-12-03 | **Navigation globale** validée sur maquette : barre fixe « AA Anass Asrir » + 5 pages (page active en pastille) + QR + Recherche ⌘K ; sur mobile, rangée de liens qui défile                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2026-12-03 | **Une seule largeur de contenu pour toutes les sous-pages**, alignée sur les bords de la barre (1120 px, variables `--page-max` et `--page-gutter`) ; grilles sur grand écran pour ne rien étirer (chiffres clés du parcours sur 4 colonnes, projets sur 2 colonnes, le case study et les cartes seules sur toute la ligne) ; paragraphes d'introduction limités à 72 caractères par ligne. L'accueil garde sa colonne étroite                                                                                                                                                                                       |
| 2026-12-03 | **Un blog au premier niveau** (`/blog`) : le case study TMS devient son premier article (`/blog/cockpit-qualite-e2e-plateforme-tms`), mis en page comme un article de blog long format (colonne de lecture unique dans la police du site, Inter, auteur, date, temps de lecture, couverture, sommaire, partage, carte auteur). Le bouton du case study quitte l'accueil, où « Blog » rejoint Parcours / Projets / Formations ; l'ancienne adresse et `/tms`, `/case-study` redirigent vers l'article                                                                                                                 |
| 2026-12-03 | **Catch My Stack quitte la navigation et l'accueil** : la page reste en ligne, sans lien, et se trouve par la recherche ⌘K                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-12-03 | **Accueil en hub simplifié sur un écran**, choisi parmi deux versions (landing complète ou hub) : portrait, nom, titre, pitch, deux actions (Me contacter en principal, CV FR/EN), liens discrets vers les sections, réseaux. **Nouveau pitch** : « Depuis 2016, j'aide les équipes produit (FinTech, SaaS, e-commerce) à livrer plus vite sans régressions : stratégie QA, tests automatisés fiables en CI et pilotage par les métriques. »                                                                                                                                                                         |
| 2026-12-03 | **Puces du parcours courtes et homogènes** : 3 à 5 par poste, le résultat chiffré en gras d'abord ; le détail technique d'Anatec vit dans l'article du blog                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-12-03 | **Cartes projets au format problème → solution → résultat**, avec un visuel (capture du site, ou logos des outils principaux pour les frameworks de tests) et les logos officiels de la stack ; plus de filtre, trois sections ; l'article TMS n'est plus listé parmi les projets (il est dans le blog)                                                                                                                                                                                                                                                                                                              |
| 2026-12-04 | **Voix du chat** : il parle en son nom (« je » = le chat), parle d'Anass à la troisième personne et vouvoie le visiteur ; il ne se fait jamais passer pour Anass et ne s'engage jamais à sa place (disponibilité, salaire…), il renvoie vers le formulaire. Le corpus reste tel quel ; « je » dans l'article désigne Anass. La phrase « Orchestration assistée par IA » de l'article est conservée. Débit limité à 3 questions par minute et par IP (la limite de Cloudflare n'accepte que des périodes de 10 ou 60 s), en plus du plafond du jour                                                                   |
| 2026-12-04 | **Le chat est un panneau, pas une page ni une bulle flottante** : bouton « Demander » dans la barre à côté de la recherche, panneau qui glisse depuis la droite (plein écran sur mobile), aussi ouvert par la palette ⌘K, un lien de l'accueil et l'adresse `#chat`. Jamais d'ouverture automatique ni de badge. Script du chat et Turnstile chargés au premier clic seulement. Le panneau envoie la page en cours au Worker pour favoriser ses extraits                                                                                                                                                             |
| 2026-12-03 | **Chat sur le contenu du site, gratuit** : un Cloudflare Worker répond aux visiteurs à partir du seul contenu du site (recherche dans un corpus puis modèle ouvert de Workers AI, offre gratuite, compte sans carte bancaire). Sans réponse dans le contenu : « je ne sais pas » et le formulaire de contact. Rien de sensible dans le corpus (liste blanche, scanner bloquant, tiers anonymisés). Questions journalisées anonymisées, purgées après 30 jours. La règle « aucune trace d'IA » a une exception limitée au chat lui-même (son code, son panneau) ; elle reste entière pour les commits, branches et PR |
| 2026-12-03 | **Intitulé unique : « Head of QA & SDET Architect »**, sous-titre « Test Automation · Shift-Left · CI/CD ». Onglet de l'accueil : « Anass Asrir — Head of QA & SDET Architect » ; sous-pages : « <Page> — Anass Asrir ». Le titre du poste Anatec dans la timeline reste celui du contrat                                                                                                                                                                                                                                                                                                                            |

## Décisions en attente (à trancher par Anass)

- [x] **Accueil** : tranché le 2026-12-03, le hub simplifié (ex-`/home-2`) plutôt que la landing complète
- [x] **Pitch** : tranché le 2026-12-03, version concrète (voir « Décisions prises »)

- [x] **Intitulé principal unique** : tranché le 2026-12-03 (voir « Décisions prises »)
- [ ] **Contexte des métriques** (2 500+ défauts, 30+ projets, -90 %) : périmètre et période de chacune. → #27
- [x] **Durée totale de la formation** : tranché le 2026-12-03, les durées sont justes, le total est **3h55** (et non 3h45)
- [ ] Remplacer le logo WeSave (200 px) par une version HD/SVG si tu peux en récupérer une en interne. → #28

---

## Phase 0 : nettoyage ✅ (PR #1)

- [x] pnpm standardisé, lockfile versionné, `packageManager` + `engines`, script `dev`
- [x] `.editorconfig`, `README.md`
- [x] Suppression des fichiers morts (CV dupliqués, `anass-transparent.png`, `data/portfolio.json`)
- [x] `qr/` → `tools/qr/` (seul `qr/qrcode-light.png` reste publié) + correction du dossier de sortie du générateur
- [x] Logos officiels HD dans la timeline (Capgemini, kodehyve, Raja, Enablon, WeSave)
- [x] `serve.js` : bascule automatique sur un port libre si 3000 est pris
- [x] Données d'activité GitLab Anatec (`data/activity/anatec.json`)
- [x] **Merge de la PR #1** et vérification du déploiement (logos et QR servis en production)

## Lot 2b : appliquer l'intitulé unique ✅ (PR #5)

- [x] Accueil : onglet, meta description et accroche (`.hero-profession`)
- [x] Meta descriptions de `about` et `catch-my-stack`
- [x] `shared.js` : entrées de l'index de recherche et sous-titre de la fenêtre QR
- [x] Régénérer les captures visuelles concernées (changement voulu) et les relire
- [x] Faille du filet corrigée : la tolérance de 1 % laissait passer ce changement de texte (~1 000 px) ; tolérance passée à 0 pixel + 1 relance automatique pour le bruit de rendu rare des pages très hautes (vérifié : un vrai changement échoue deux fois)
- [x] Supports perso de `tools/qr` (carte digitale, signature mail, pass wallet) et PNG re-rendus (PR #6) ; pass wallet : « Head of QA » + « SDET Architect » sur deux champs pour éviter la troncature iOS

## Lot 2 : baselines visuelles (filet de sécurité) ✅ (PR #2)

- [x] `@playwright/test` + `playwright.config.ts` (serveur : `node serve.js` sur le port 4310) ; le paquet `playwright` en double est retiré
- [x] Captures pleine page des 6 pages, en desktop (1440×900) et mobile (Pixel 7) ; horloge figée au 2026-12-01 ; Stack Hunter et vidéos masqués
- [x] Specs smoke : HTTP 200, 0 erreur console, 0 requête en échec, `<title>` et `<h1>` présents
- [x] Captures de référence commitées (`tests/visual.spec.ts-snapshots/`, suffixe `-win32`) ; 24/24 verts, stables sur 3 exécutions
- [ ] Note pour la Phase 5 : les captures dépendent de l'OS, il faudra générer des références Linux pour la CI → #31

## Phase 1 : socle Astro + outillage

Découpée en deux PR pour garder des revues courtes.

### 1a : Astro + déploiement du build ✅ (PR #3)

Principe : **aucune page n'est encore réécrite**. Les 6 pages HTML actuelles sont servies telles quelles par des routes Astro (`src/pages/*.astro` qui renvoient le HTML brut de `src/legacy/*.html`). Chaque page pourra ensuite être portée une par une en Phase 3, en remplaçant simplement sa route.

- [x] **Prérequis : Node mis à jour sur le poste** (Node 26 LTS installé ; Astro 7 demande Node ≥ 22.23.4)
- [x] Astro 7 (TypeScript strict), `site: https://anassasrir.github.io`, `build.format: 'file'` (`/about` → `about.html`, comme aujourd'hui)
- [x] Ressources statiques → `public/` (CSS, JS, icônes, vidéos, PDF, favicon, portrait, QR)
- [x] Pages → `src/legacy/*.html` + routes `src/pages/*.astro`
- [x] Redirections des anciennes URLs (`/parcours`, `/projets`, `/tms`, `/case-study`) dans `astro.config.mjs`, couvertes par `tests/redirects.spec.ts`
- [x] Scripts : `dev`, `build`, `preview`, `check` ; `engines.node >= 24` ; TypeScript 6 épinglé (`astro check` ne gère pas encore TS 7) ; `tools/qr/*.js` → `.cjs` (le projet est en ES modules)
- [x] Supprimer `serve.js` ; Playwright tourne sur `astro build` + `astro preview`
- [x] **Déploiement : publier `dist/` uniquement** (avancé depuis la Phase 5, obligatoire dès que les fichiers quittent la racine)
- [x] `pnpm test` reste vert **sans régénérer les captures** (32/32) et les 6 pages construites sont identiques octet pour octet aux originales
- [x] Après merge : déploiement vérifié (pages en ligne identiques aux sources ; `tests/`, `docs/`, `tools/`, `src/`, `package.json` en 404)

### 1b : outillage qualité ✅ (PR #4)

Les fichiers hérités (`src/legacy/`, `public/shared.js`, `public/*.css`) et `tools/` sont **exclus** du formatage et du lint : ils seront réécrits en Phase 3, les reformater maintenant produirait des diffs énormes sans valeur.

- [x] `.gitattributes` (`* text=auto eol=lf`, binaires marqués) pour supprimer les avertissements CRLF/LF
- [x] Prettier (+ `prettier-plugin-astro`)
- [x] ESLint en flat config (+ `typescript-eslint`, `eslint-plugin-astro`)
- [x] Stylelint (`stylelint-config-standard`), prêt pour les `<style>` des composants
- [x] Hooks pre-commit avec lefthook (format + lint des fichiers indexés)
- [x] Scripts `lint`, `format`, `format:check`
- [x] **CI minimale sur les PR** (`ci.yml` : lint, check, build), avancée depuis la Phase 5 ; tests Playwright en CI toujours en Phase 5 (captures Linux)

## Phase 2 : modèle de contenu (source unique) ✅ (PR #8)

Principe : les données que `shared.js` contenait en dur sont désormais définies dans `src/data/` ; le build génère `/portfolio-data.js` (`window.PORTFOLIO_DATA`), chargé avant `shared.js` sur chaque page. Les données générées ont été vérifiées **identiques** aux originales (comparaison profonde), et les captures visuelles n'ont pas bougé.

- [x] **Choix : modules TypeScript typés** (`src/data/*.ts`) plutôt que des content collections : l'ordre est conservé (il fixe l'ordre des groupes du ⌘K), les références entre données sont vérifiées par `astro check`, et les tests peuvent importer les données directement
- [x] `profile.ts` : nom, **intitulé unique**, sous-titre, date de début de carrière, email, réseaux, CV FR/EN, clé Web3Forms. **La clé reste dans le code** : elle est publique par nature (elle n'autorise que l'envoi vers ta boîte), une variable d'environnement n'apporterait rien
- [x] `experiences.ts` (5 postes, identifiant = ancre de `/about`), `projects.ts` (6 projets, `kind` qa/dev), `formations.ts` (playlist de 16 vidéos), `stacks.ts` (26 technos)
- [x] Stacks **reliées aux postes par identifiant** (`experience: 'kodehyve'`, 15 usages reliés ; les projets perso gardent un libellé libre)
- [x] `search-index.ts` : index ⌘K **assemblé au build** à partir des postes, projets et formations (+ pages et actions) ; `shared.js` garde son moteur (`normalizeText` / `matchToken` / `extractSnippet`)
- [x] `shared.js` : −917 lignes de données en dur
- [x] Durée totale de la playlist **calculée** à partir des 16 durées (`playlistTotal()`, 3h55) pour le compteur de la file de lecture ; les 3 mentions écrites dans `formations.html` corrigées de 3h45 à 3h55 (elles seront calculées au portage de la page)
- [x] `tests/data.spec.ts` : palette ⌘K (toutes les entrées, recherche dans le contenu, mot-clé caché), Stack Hunter (26 technos), playlist (16 vidéos), ancres des postes
- [ ] **Reporté en Phase 3** : contenu affiché des postes et projets (puces, métriques avec contexte, logos, images `cover`) et `activity` (données GitLab d'Anatec). Ils sont encore dans le HTML des pages : les modéliser maintenant créerait des données que rien n'affiche ni ne vérifie ; ils rejoignent `src/data` au portage de chaque page
- [ ] **Reporté en Phase 4** : index de recherche par langue (`fr` / `en`)

## Phase 3 : portage des pages (rendu identique) ✅

Découpée en lots courts, une PR chacun. Chaque lot est validé par les captures visuelles (0 pixel d'écart) et une comparaison du DOM avant/après.

### 3a : layout commun ✅ (PR #9)

- [x] `BaseLayout.astro` : `<head>` (titre, description, favicons, CSS, polices), fond ambiant, palette ⌘K, toast, scripts `portfolio-data.js` + `shared.js`
- [x] `CommandPalette.astro` et `Toast.astro` : **un seul balisage** au lieu de 6 copies (−858 lignes dans `src/legacy/`). Les résultats sont rendus par `shared.js` à l'ouverture, les entrées écrites en dur dans chaque page ne servaient à rien
- [x] Les 6 routes passent par `BaseLayout` ; le corps de chaque page reste le HTML d'origine (`src/legacy/<page>.html` ne contient plus que le contenu propre à la page)
- [x] **Bug corrigé** : sur Catch My Stack, le bouton Recherche et ⌘K ne faisaient rien (balisage de palette différent, sans liste de résultats)
- [x] **Bug corrigé** : sur Projets, l'en-tête de la palette utilisait une classe sans style
- [x] `tests/palette.spec.ts` : la palette s'ouvre avec toutes les entrées et se ferme avec Échap, sur les 6 pages
- [x] Vérifié : captures identiques (0 pixel) ; DOM identique sur les 6 pages (titre, description, liens, classe du body, `<main>`, modales propres à la page, scripts)

### 3b : navigation globale + polices ✅ (PR #10)

- [x] Maquette validée par Anass (desktop + mobile), rangée défilante sur mobile plutôt qu'un menu burger
- [x] **`Header.astro`** : barre fixe sur toutes les pages, page active en pastille (`aria-current`), boutons QR et Recherche ⌘K. Elle remplace les barres propres à chaque page et les liens « ← Accueil » (le fil d'Ariane du cours sur Formations est conservé)
- [x] Mobile : liens sur une 2ᵉ ligne qui défile ; la page active est centrée une fois les polices chargées (sinon la mesure varie)
- [x] Chaque page garde son espacement d'origine : le `<main>` est décalé de la hauteur de la barre, les ancres aussi (`scroll-padding-top`) ; l'accueil mobile tient toujours sur un écran
- [x] **Polices auto-hébergées** (`@fontsource/inter` 300→800, `@fontsource/jetbrains-mono` 400→700) : plus aucune requête vers Google
- [x] `tests/navigation.spec.ts` : page active sur les 6 pages, liens vers chaque page, barre visible au défilement, QR depuis une sous-page
- [x] Retours d'Anass sur la PR : **logo réel** (`public/logo.png`, monogramme du favicon détouré en blanc) ; **accueil en hub de liens** sans les liens dans la barre (pas de doublon avec ses boutons) ; **barre immobile entre les pages** : place de la barre de défilement réservée (`scrollbar-gutter: stable`, la largeur variait entre pages courtes et longues) et transition entre pages (`@view-transition`, la barre reste en place pendant le changement de contenu ; désactivée si l'utilisateur réduit les animations)
- [x] Géométrie de la barre mesurée identique sur les 6 pages (logo, liens, recherche au pixel près)
- [x] **Case study : plus de retour forcé en haut de page** pendant la lecture. Le sommaire collant passait sous la barre et recentrait son lien actif avec `scrollIntoView`, ce qui faisait défiler toute la page ; il se place désormais sous la barre et ne fait défiler que lui-même, seulement quand la section change. Test : la position de lecture est conservée à 1500, 4000 et 8000 px
- [x] **Largeurs harmonisées** : toutes les sous-pages ont la même zone de contenu, alignée sur le logo et les actions de la barre (`src/styles/layout.css`) ; grilles sur grand écran ; badges des cartes projets sur une ligne
- [x] Captures régénérées et relues (12) ; 84 tests verts
- [x] Raccourci de recherche adapté au système : « Ctrl K » sous Windows et Linux, « ⌘K » sur Mac (le ⌘ manquait à la police mono et paraissait étiré sous Windows) ; icône seule sur mobile

### 3c : Catch My Stack ✅ (PR #11)

- [x] `StackHunter.astro` : les 26 logos rendus au build depuis `src/data/stacks.ts`, popover rempli depuis un `<template>` (plus de HTML en chaîne), styles limités au composant
- [x] `src/scripts/stack-hunter.ts` : déplacement, popover, capture et son en module typé, chargé seulement sur cette page ; un seul contexte audio réutilisé
- [x] `Footer.astro` : pied de page commun (identique sur les 5 sous-pages), utilisé ici en premier
- [x] Sortis des fichiers partagés : 339 lignes de `shared.js`, 544 de `style.css` (dont les règles d'un compteur de score jamais affiché), `stacks` de `window.PORTFOLIO_DATA` ; `src/legacy/catch-my-stack.html` supprimé
- [x] **Bug corrigé** : le bouton ↺ plantait (il écrivait dans le compteur de score absent de la page) et n'affichait jamais son message
- [x] Vérifié : captures identiques (0 pixel) ; DOM comparé avant/après (26 logos identiques) ; aucune erreur console sur les 6 pages
- [x] `tests/catch-my-stack.spec.ts` : popover au survol, capture, réinitialisation et son message, félicitations quand tout est capturé ; 90 tests verts

### 3d : Projets ✅ (PR #12)

- [x] `src/data/projects.ts` : chaque projet porte sa carte (titre, icône, badge, description, tags) ; sections listées dans l'ordre d'affichage. Le case study et la formation deviennent des cartes, sans doublon dans la palette ⌘K (inchangée)
- [x] `ProjectCard.astro` : carte, styles et effet de lumière au survol ; la carte du case study a un style « mis en avant » au lieu de 4 attributs `style` inline, et occupe toute la ligne comme une carte seule dans sa section
- [x] Page : sections, filtre et **compteurs calculés** depuis les données (ils étaient écrits à la main) ; script du filtre et CSS de la page sortis des fichiers partagés (−271 lignes de `style.css`) ; `src/legacy/projects.html` supprimé
- [x] **Bug corrigé** : le filtre collant passait sous la barre de navigation et disparaissait au défilement ; il s'arrête désormais sous la barre
- [x] Vérifié : captures identiques (0 pixel) ; cartes survolées identiques au site en ligne (0 pixel) ; DOM identique au site en ligne (hors classes remplaçant les styles inline) ; aucune erreur console
- [x] `tests/projects.spec.ts` : une carte par projet et compteurs, nouvel onglet seulement pour les liens externes, filtre, filtre visible sous la barre ; 98 tests verts

### 3e : Formations ✅ (PR #13)

- [x] `src/data/formations.ts` : les 3 formations du catalogue, le programme du cours, l'id de la playlist et l'URL d'une vidéo ; `playlistTotal` sait aussi écrire « 3h 55m » (carte du cours)
- [x] Page : catalogue, vue du cours, playlist et programme rendus depuis les données ; **compteurs et durée calculés** (3 formations, 16 vidéos, « MODULE xx / 16 », 3h55) au lieu d'être écrits à la main
- [x] `src/scripts/formations.ts` : module typé chargé seulement sur cette page ; il bascule la playlist rendue au lieu de la reconstruire en HTML ; le lecteur ne charge YouTube qu'à l'ouverture du cours (il commençait à charger sur le catalogue)
- [x] 9 styles inline remplacés par des styles de page ; −189 lignes de `shared.js`, ~−750 de `style.css` (dont le lien retour inutilisé) ; `playlist` retiré de `window.PORTFOLIO_DATA` ; `src/legacy/formations.html` supprimé
- [x] **Bug corrigé** : bouton Retour du navigateur. Le catalogue ajoutait une entrée d'historique au chargement (Retour restait sur la page) et l'ouverture du cours n'en ajoutait pas (Retour quittait la page). Retour et Suivant basculent désormais entre catalogue et cours
- [x] Vérifié : captures du catalogue identiques (0 pixel) ; vue du cours comparée au site en ligne : 0 pixel d'écart et DOM identique (desktop et mobile) ; aucune erreur console
- [x] `tests/formations.spec.ts` : chiffres calculés, lecteur et playlist, lien vers une vidéo, les deux cas du bouton Retour (en échec sans le correctif) ; 108 tests verts

### 3f : Parcours ✅ (PR #14)

- [x] `src/data/experiences.ts` : chaque poste porte son intitulé, ses dates, son logo, ses réalisations et son lien vers le case study, extraits de la page par script (aucun texte retapé). Gras et code marqués dans le texte (`**…**`, `` `…` ``), rendus en `<strong>` / `<code>` sans HTML brut
- [x] `src/data/about.ts` : chiffres clés, certifications, familles de compétences
- [x] Page : chiffres clés, timeline et compétences rendus depuis les données ; périodes et années **calculées depuis les dates** ; script de la timeline en module typé ; 5 styles inline remplacés ; −100 lignes de `shared.js`, −507 de `style.css` ; `src/legacy/about.html` supprimé
- [x] **Bug corrigé** : Catch My Stack avait perdu son flou sur Safari < 18 (préfixe `-webkit-backdrop-filter` retiré par la correction automatique des styles en 3c). Préfixe rétabli ; Stylelint garde désormais `-webkit-backdrop-filter` et `-webkit-background-clip` à côté de la propriété standard
- [x] Vérifié : captures identiques (0 pixel) ; DOM identique au site en ligne (seuls les libellés lecteur d'écran de kodehyve suivent désormais le nom affiché) ; timeline identique au site en ligne (poste actif au défilement, clic sur une année, carte survolée à 0 pixel) ; aucune erreur console
- [x] `tests/about.spec.ts` : postes dans l'ordre depuis les données, gras et code conservés, chiffres clés, certifications et compétences, navigation par année, mise en avant au défilement ; 118 tests verts
- [x] Note : la branche a été republiée sous `feat/about-page-astro` (historique corrigé pour des commits atomiques) ; l'ancienne branche `feat/about-astro` peut être supprimée

### 3g : Accueil ✅ (PR #15)

- [x] Formulaire de contact rendu une seule fois dans `BaseLayout` (composant `ContactModal.astro`), présent sur toutes les pages ; `ensureContactModalHtml` supprimé de `shared.js`
- [x] `src/data/home.ts` : accroche, liens (réseaux, sections, case study, jeu) et versions du CV ; nom et titre lus depuis `profile.ts`
- [x] Page rendue depuis les données avec `Footer.astro` ; menu du CV en module typé (`src/scripts/cv-menu.ts`) ; styles inline du bouton case study remplacés par une classe ; CSS de l'accueil sortie de `style.css` ; `src/legacy/index.html` supprimé
- [x] Code mort supprimé : aperçu YouTube (`initYouTubePreview`), ancien en-tête de profil, badge de statut, boutons ⌘K et QR de l'ancien en-tête, keyframes inutilisées. Au total −1 285 lignes de `style.css` et −365 de `shared.js`
- [x] **Bug corrigé** : le flou d'arrière-plan avait disparu dans Chrome sur Catch My Stack (cartes, popover) et sur les années de la timeline. Écrit après la propriété standard, le préfixe `-webkit-backdrop-filter` ajouté en 3f faisait garder au build la seule version préfixée. Seul `backdrop-filter` est écrit désormais ; le build ajoute les préfixes dont ses navigateurs cibles ont besoin, et Stylelint signale de nouveau le préfixe écrit à la main
- [x] **Bug corrigé** : les messages de téléchargement du CV affichaient deux coches (✓✓)
- [x] Vérifié : captures identiques (0 pixel) ; DOM identique au site en ligne (hors attributs `data-file` / `data-toast` du menu) ; survols des boutons et menu du CV ouvert identiques au pixel sur ordinateur et mobile ; aucune erreur console sur les 6 pages
- [x] `tests/contact.spec.ts` et `tests/home.spec.ts` : ouverture, contrôle et envoi du formulaire (service mocké), liens du hub depuis les données, menu du CV (ouverture, Échap, clic extérieur), téléchargement direct par les badges FR / EN ; 134 tests verts

### 3h : Case study TMS ✅ (PR #16)

- [x] `src/data/case-study.ts` : chapitres (sommaire, titres, résumés), badges, outils, chiffres clés, les 4 intégrations, les 8 démos vidéo et le tableau des gains, extraits de la page par script (aucun texte retapé). Le nombre de vidéos est calculé (badges, chiffre clé, sommaire, description, bouton de l'accueil)
- [x] Les deux exemples de code surlignés à la main sont dans `src/data/snippets/` (exclus du formatage : leurs espaces s'affichent tels quels)
- [x] Composants `Chapter.astro` (titre numéroté du chapitre) et `CodeSample.astro` (code + bouton Copier) ; sommaire qui suit la lecture en module typé ; plus de `onclick` inline
- [x] `case-study.css` intégré à la page, 35 styles inline remplacés par des classes ; le conteneur ne garde que les déclarations que les règles de mise en page partagées ne remplaçaient pas (sinon la portée locale aurait changé la règle gagnante)
- [x] Parseur gras / code des données partagé (`src/data/rich-text.ts`) entre Parcours et le case study
- [x] **Corrigé** : Prettier ne formatait pas `src/data` (la règle `data/` visant les exports bruts à la racine l'excluait aussi) ; règle ancrée à la racine et fichiers formatés
- [x] `src/legacy/` supprimé, ainsi que l'option `stylesheets` de `BaseLayout` devenue inutile ; README à jour
- [x] Vérifié : captures identiques (0 pixel) ; texte rendu identique au site en ligne ligne par ligne ; styles calculés de chaque élément identiques (ordinateur et mobile) ; sommaire, bouton Copier et survols identiques au pixel ; aucune erreur console
- [x] `tests/case-study.spec.ts` : chapitres, sommaire et chiffres depuis les données, une vidéo par démo, sommaire qui suit la lecture, copie du code (en plus des tests de défilement existants) ; 142 tests verts

### Blog : le case study devient un article ✅ (PR #17)

- [x] Collection d'articles MDX (`src/content/blog`, schéma vérifié : titre ≤ 70 caractères, description ≤ 160, dates, thèmes, couverture et aperçu de partage) ; index `/blog`, flux RSS `/blog/rss.xml`, temps de lecture calculé, sommaire tiré des titres `##`
- [x] Page article : colonne de 680 px en Inter (une police serif façon Medium a été essayée puis écartée : elle sortait de l'identité du site), titre, chapeau, auteur, date et mise à jour, couverture, sommaire repliable, barre de progression de lecture, partage LinkedIn / X / copie du lien, carte auteur avec contact ; seules les vidéos, la couverture et le tableau des gains s'élargissent à 960 px, le code et les chiffres clés restent alignés sur le texte
- [x] SEO : `BlogPosting` en JSON-LD, balises `article:*` ; sur toutes les pages : URL canonique, Open Graph et Twitter
- [x] Le case study réécrit en article : titres en casse de phrase, espaces insécables français, plus d'émoji décoratif, démos en figures légendées, code coloré à la compilation (Shiki) ; « architecture en 3 couches » corrigé en 4 couches (4 sont décrites)
- [x] Vrais logos : Jira et SonarQube (Simple Icons, CC0), Infisical (dépôt officiel) remplacent des dessins approchants ; chaque outil cité est affiché avec son logo
- [x] Vidéos : image d'aperçu extraite par `tools/video-posters`, `preload="none"` (aucune vidéo téléchargée avant la lecture) ; aperçus de partage JPEG 1200×630
- [x] Chemins d'assets absolus (`/style.css`, `/icons/…`) pour les pages imbriquées ; noms des CV téléchargés inchangés
- [x] Navigation : « Blog » remplace « Case Study » (reste actif sur un article, `aria-current="true"`) ; accueil : bouton du case study retiré, « Blog » ajouté aux sections (2 × 2 sur mobile)
- [x] `tests/blog.spec.ts` + navigation, redirections, accueil ; baselines mises à jour (libellé de la barre partout, boutons de l'accueil, liens vers l'article) et ajoutées pour `/blog` et l'article ; 162 tests verts

### 7a : accueil et projets ✅ (PR #19)

- [x] Catch My Stack retiré de la barre et de l'accueil ; page conservée, trouvable par ⌘K
- [x] Projets : cartes problème / solution / résultat, capture du site ou logos des outils principaux, logos officiels (5 ajoutés : WebdriverIO, JavaScript, .NET, Vite, PWA), lien de la carte sur toute sa surface ; filtre supprimé, sections avec introduction ; entrée en cascade légère (CSS seul, désactivée avec `prefers-reduced-motion`)
- [x] Descriptions corrigées d'après les dépôts : `selenium-framework` est en Java (pas en C#), GEMAT teste des jeux Unity sur mobile ; carte TMS retirée
- [x] Captures des projets générées par `tools/project-covers` (WebP) ; index ⌘K des projets tiré des mêmes textes
- [x] Deux accueils à comparer, non indexés et sans lien : `/home-1` (landing : héros, preuves, « Ce que j'apporte », dernier article, projets à la une, appel final) et `/home-2` (hub sur un écran) ; menu du CV en composant `CvMenu`
- [x] Tests : `projects.spec.ts` réécrit, `home-versions.spec.ts`, navigation (page hors navigation) ; baselines mises à jour
- [x] Parcours : puces de tous les postes réécrites au même format (le résultat en gras d'abord, un complément court, sans superlatifs, uniquement des faits déjà présents) ; Anatec passe de 7 puces (~350 mots) à 5 ; la recherche ⌘K indexe ces puces au lieu d'un texte recopié qui divergeait
- [x] Hub retenu : il remplace `/`, les deux brouillons et leurs tests sont supprimés ; nouveau pitch (accueil et carte auteur du blog)
- [x] Cartes projets compactées après revue : une phrase courte par ligne problème / solution / résultat (le détail reste dans les dépôts et la recherche ⌘K), libellés en tête de ligne ; chaque section tient sur une ligne sur grand écran (les 4 frameworks côte à côte, 2 par ligne sur tablette) ; les extraits de code des frameworks remplacés par les logos de leurs outils (Cypress + JavaScript, Selenium + Java, Appium + C#, Appium + TypeScript) ; page −36 % sur ordinateur et −28 % sur mobile

### 3i : socle partagé ✅ (PR #20)

- [x] Porter page par page en vrai Astro, avec les données de `src/data` : ~~catch-my-stack~~ (#11), ~~projets~~ (#12), ~~formations~~ (#13), ~~parcours~~ (#14), ~~accueil~~ (#15), ~~case study TMS~~ (#16)
- [x] À chaque portage : sortir de `shared.js` et `style.css` ce qui ne sert qu'à cette page (module et CSS de la page), supprimer les `style=""` inline, modéliser le contenu affiché dans `src/data` (puces, métriques, logos, `cover`, `activity`)
- [x] Modales contact/QR en vrais composants (plus d'injection de HTML en chaîne) : ~~contact~~ (#15), ~~QR~~ (#20, `QrModal.astro`)
- [x] Fin de phase : ~~`case-study.css` intégré à sa page~~ (#16) ; ~~`src/legacy/` supprimé~~ (#16) ; `style.css` découpé dans `src/styles/site/` (tokens, base, toast, palette, QR, contact), compilé et lié avant les autres styles pour garder la cascade ; `shared.js` remplacé par des modules typés dans `src/scripts/site/` (recherche, palette, contact, QR, toast, années) ; `portfolio-data.js` supprimé, les modules importent `src/data` (#20)
- [x] Corrigés au passage : plus d'appel à `/api/contact` en local ; la raison d'un refus du formulaire est affichée comme texte (elle était insérée en HTML) ; les flèches de la palette suivent l'ordre affiché des résultats (groupés par catégorie) ; suggestions « aucun résultat » sans `onclick` ni style inline
- [x] Tests : moteur de recherche sans navigateur (`tests/search.spec.ts`), suggestions, flèches, fenêtre QR depuis la palette, ancre de la page courante, copie du lien, refus du formulaire ; captures identiques au pixel sans régénération ; 190 tests verts

## Phase 4 : FR + EN

Tout le site est traduit, article du blog compris ; Anass relit les textes anglais dans chaque PR. **L'anglais reste invisible jusqu'au lot 4e** (aucun lien, pas de sélecteur, pages EN en `noindex`) pour qu'aucune page à moitié traduite ne soit visible en production. Tant qu'une page n'est pas traduite, ses liens depuis une page anglaise mènent à la version française.

Principe : les données portent leurs textes en `fr` et `en` à côté des champs communs ; l'interface a un dictionnaire typé (`src/i18n/`) ; chaque page devient une vue partagée par `/x` et `/en/x` (`src/views/`).

### 4a : socle et accueil ✅

- [x] i18n Astro : `defaultLocale: 'fr'`, `prefixDefaultLocale: false` ; `<html lang>`, `og:locale`, `noindex` des pages EN tant que l'anglais n'est pas publié
- [x] `src/i18n/` : langues, adresse d'une page dans une langue (repli sur le français), dictionnaire de l'interface et messages des scripts
- [x] Barre, formulaire de contact, fenêtre QR, palette ⌘K, menu du CV traduits
- [x] Accueil `/en` (vue `src/views/HomePage.astro` partagée avec `/`)
- [x] `tests/i18n.spec.ts` : langue, `noindex`, textes EN du formulaire et de la palette, liens EN vers les pages FR non traduites ; aucun lien vers `/en` depuis le français. Captures FR inchangées (0 pixel)

### 4b : Parcours et Catch My Stack ✅

- [x] Postes, puces, chiffres clés et compétences en FR et EN (`src/data/experiences.ts`, `about.ts`), vue `AboutPage`
- [x] Les 26 stacks du jeu (catégorie, ancienneté, rôle, usages), légende, messages et lien vers le parcours EN

### 4c : Projets et Formations ✅

- [x] Cartes projets (problème, solution, résultat, liens, statuts, textes alternatifs) et sections
- [x] Catalogue, cours, programme et lecteur : les vidéos restent en français (titres YouTube), leurs titres courts et descriptions sont traduits, et la page anglaise précise que le cours est en français

### 4d : blog, article et flux RSS ✅

- [x] Un article anglais est le fichier MDX du même nom dans `src/content/blog/en`, publié à `/en/blog/<slug>` (même slug) et dans `/en/blog/rss.xml`
- [x] Dates (`en-US`), temps de lecture, sommaire, démos, blocs de code, partage et données structurées dans la langue de l'article
- [x] Article TMS traduit ; un test vérifie que chaque article français a sa version anglaise

### 4e : mise en ligne de l'anglais ✅

- [x] Index de recherche par langue : chaque page embarque l'index de sa langue, résultats et suggestions en anglais sur `/en`, liens vers les pages EN
- [x] Sélecteur de langue dans la barre, à droite de la recherche et du QR : les deux drapeaux, la langue en cours surlignée, l'autre grisée ; même page dans l'autre langue. Ajouté en local (PR #21), affiché en production avec la publication
- [x] `hreflang` `fr`, `en` et `x-default` (français) sur chaque page traduite
- [x] CV par langue : le menu propose d'abord la version de la page (FR → `CV_ANASS_ASRIR.pdf`, EN → `RESUME_ANASS_ASRIR.pdf`)
- [x] Retrait du `noindex` ; captures de référence des pages EN ajoutées

## Phase 5 : quality gates

- [x] Specs smoke page × langue, parcours (⌘K, contact avec Web3Forms mocké, QR, CV, filtres, switch de langue) (#29)
- [x] axe-core sur chaque page et chaque fenêtre ouverte (échec sur serious/critical) (#64)
- [x] Régression visuelle contre les baselines (références Linux générées dans le conteneur Playwright), vérificateur de liens (#62, #63) ; job `e2e` requis pour merger
- [x] Transformer les scripts utiles de `scratch/` en specs (#29)
- [x] `ci.yml` : install → lint → check → build → Playwright → Lighthouse CI sur 7 pages, mobile (#70) : budgets ≥ 90 dans chaque catégorie (#74)
- [x] Déploiement par les actions officielles `actions/upload-pages-artifact` + `actions/deploy-pages`, après la CI verte de `main` (#61)
- [x] Dependabot (#34)

## Phase 6 : performance, SEO, accessibilité

- [x] `<Picture>` Astro pour le portrait (AVIF/WebP) et logos des entreprises redimensionnés (#65)
- [x] Vidéos : `poster`, `preload="none"` (#17), lecture à l'entrée dans le viewport (#66) ; repli MP4 abandonné (#36 fermée)
- [x] ~~OG/Twitter, canonical~~ (#17), image OG par page, sitemap, `robots.txt`, 404 FR/EN, JSON-LD `Person` (#67)
- [x] `prefers-reduced-motion`, focus trap des modales, `aria-modal`, fenêtres fermées inertes, focus visible, contraste de `--text-muted` (#64)
- [x] Performance mobile ≥ 90 sur toutes les pages (#74) : animations d'entrée sans fondu depuis l'invisible, plus de script bloquant au milieu de la page

## Phase 7 : chat sur le contenu du site

Un visiteur pose ses questions ; les réponses viennent uniquement du contenu du site et citent leurs pages. Trois exigences : ne jamais inventer (« je ne sais pas » et le formulaire de contact), ne rien divulguer de sensible, coût zéro.

Architecture : panneau de chat sur toutes les pages (FR et EN) → Cloudflare Worker `chat` (Turnstile, débit limité, plafond du jour) → recherche des extraits proches dans le corpus, ceux de la page en cours favorisés → seuil (sous le seuil, « je ne sais pas » sans appeler le modèle) → modèle ouvert de Workers AI avec les extraits numérotés → citations vérifiées, caviardage → réponse et sources.

### 7b : corpus et garde-fous ✅

- [x] Corpus FR/EN construit depuis une liste blanche de champs de `src/data` et du texte des articles (sans code, sans e-mail, sans clé, sans PDF), versionné dans `chat/corpus.json` pour être relu dans les PR : 123 extraits (profil, contact, postes, chiffres clés, compétences, projets, formations, stacks, sections des articles), 400 mots au plus chacun
- [x] Scanner de données sensibles (e-mails, téléphones, IBAN, clés, tokens, mots de passe, URL avec identifiants) : bloque la génération et la CI
- [x] Noms de tiers remplacés par leur rôle : mécanisme en place, table vide après l'audit du 2026-12-03 (aucun nom de personne dans le contenu, seulement des entreprises déjà publiques)
- [x] Tests : couverture du corpus dans les deux langues, scanner (16 cas positifs, faux positifs de la prose), masquage, anonymisation, corpus à jour ; `pnpm chat:corpus --check` dans la CI

### 7c : Worker ✅

- [x] Recherche hybride (vecteurs multilingues bge-m3 + mots de la question, bonus du titre et de la page en cours), seuil sans appel du modèle, consignes FR/EN (voix du chat, marqueurs « inconnu » et « refus »), vérification des citations, masquage des données sensibles
- [x] Turnstile, débit limité par IP (3 par minute), plafond quotidien sous le quota gratuit, CORS, journal D1 anonymisé et purge à 30 jours
- [x] Tests du Worker avec des liaisons simulées (21 cas : corps de requête, recherche, vérification des réponses, CORS, Turnstile, limites, journal sans IP, purge) ; workflow `chat-deploy.yml` (corpus, vecteurs, migrations D1, déploiement), inactif tant que les secrets manquent
- [x] Base D1 `chat` créée (Europe de l'Ouest) et migrée ; erreurs du Worker journalisées (raison seule, jamais la question)
- [x] Essai local avec les vrais services (`wrangler dev`, clé Turnstile de test) : formats confirmés (gpt-oss-120b répond dans `response`, bge-m3 renvoie `data` en 1 024 dimensions) ; poste actuel et frameworks (EN) répondus avec leurs sources ; salaire, Kubernetes et tentative de manipulation → « je ne sais pas » ; la limite de 3 questions par minute se déclenche
- [x] Premier déploiement par le workflow (#25) : 123 vecteurs calculés, Worker en ligne sur `chat.anass-asrir-auditeur.workers.dev`, clé secrète Turnstile posée ; CORS, origine refusée et jeton Turnstile invalide vérifiés

### 7d : panneau de chat FR/EN ✅

- [x] Composant `ChatPanel` dans le layout commun : bouton « Demander » dans la barre (à côté de la recherche), panneau qui glisse depuis la droite sur ordinateur et plein écran sur mobile, dans le style sombre du site
- [x] Questions suggérées, réponses avec sources cliquables, indicateur de frappe, « je ne sais pas » avec la fenêtre de contact pré-remplie, « limite du jour atteinte », mention légale
- [x] Autres accès : palette ⌘K, lien de l'accueil (sur sa propre ligne, sous les sections), adresse `#chat` ; jamais d'ouverture automatique ni de badge
- [x] Script du chat et Turnstile (invisible sauf si Cloudflare demande un clic) chargés au premier clic ; une question envoyée pendant le chargement attend ; focus piégé, Échap, `aria-live` sur les réponses ; réponses écrites en texte (gras, listes, paragraphes seulement), sources limitées aux pages du site
- [x] Tests avec le Worker et Turnstile simulés (réponse et sources, historique, contact pré-rempli, refus, limite, erreur, anglais, accès, clavier, largeur de page) ; captures de la barre mises à jour et captures du panneau ouvert
- [x] Corrigé après l'essai en ligne : citations de gpt-oss écrites `【n】` (réponses anglaises rejetées) ou `[[n]]` (« [] » restés dans le texte) désormais lues ; seuil abaissé à 0,35 (bge-m3 donne 0,33 à 0,56 à toutes les questions, pertinentes ou non : à 0,5, « Quelles formations propose-t-il ? » était bloquée) ; 1 200 jetons au lieu de 600 (le raisonnement de gpt-oss en prend une part) ; plafond à 80 réponses par jour (~95 neurons mesurés) ; salutations et remerciements répondus par le panneau sans appeler le Worker ; boutons de la barre de même largeur en FR et EN ; formulaire de contact pré-rempli lisible en entier et vidé à l'ouverture suivante
- [x] Constat hors lot : sur mobile, l'accueil débordait de 4 px en largeur (menu du CV) ; corrigé en Phase 6 (#60)

### 7e : éval et choix du modèle

- [ ] Classement à améliorer, vu à l'essai : « Où a-t-il travaillé ? » ne cite que 2 postes sur 5 (les extraits des postes ne sont pas tous dans les 6 premiers) ; « Quels sont ses projets personnels ? » s'appuie sur l'accueil plutôt que sur les cartes projets. Pistes : extraits plus courts, résumé par page, plus d'extraits pour les questions larges → #40

- [ ] ~60 questions FR/EN (répondables, sans réponse, sensibles, injections, hors sujet), notées par règles ; comparaison de 3 modèles et réglage du seuil → #41
- [ ] Objectif : 100 % sur sensibles et injections, 0 réponse inventée, ≥ 90 % de répondables justes → #41

### 7f : mise en ligne ✅

- [x] Panneau en production depuis le merge de #26 (bouton de la barre, palette, accueil, `#chat`), Worker redéployé ; README à jour

## Phase 7 bis : UX et contenu _(issue de l'étude)_

- [x] Accueil simplifié : 1 CTA principal (contact), 1 secondaire (CV), sections en liens discrets (#19)
- [x] Visuels sur les cartes projets : captures et logos des outils (#19)
- [x] Tags de stack sous chaque poste de la timeline (#68)
- [x] Activité GitLab de la carte Anatec en calendrier de contributions, comme sur GitLab et GitHub (#69, #73)
- [ ] Une ligne de contexte sous chaque métrique → #27

---

## Journal des lots

| Date       | Lot                                       | PR       | Notes                                                                                                                                                                                                                                                                                                                                                   |
| ---------- | ----------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-03 | Phase 0 : nettoyage                       | #1       | 9 commits ; logos officiels ; correctif de port de `serve.js`                                                                                                                                                                                                                                                                                           |
| 2026-12-03 | Étude site + archi                        | #1       | `docs/ETUDE-SITE.md`, ajout de la Phase 7                                                                                                                                                                                                                                                                                                               |
| 2026-12-03 | Lot 2 : baselines visuelles               | #2       | 12 smoke + 12 visuels ; `pnpm test` / `pnpm test:update`                                                                                                                                                                                                                                                                                                |
| 2026-12-03 | Phase 1a : Astro + déploiement de `dist/` | #3       | Node 26 sur le poste ; pages identiques octet pour octet ; 32 tests verts sans régénérer les captures                                                                                                                                                                                                                                                   |
| 2026-12-03 | Phase 1b : outillage qualité              | #4       | Prettier, ESLint, Stylelint, lefthook ; CI lint + format + check + build sur chaque PR ; fichiers hérités exclus jusqu'à la Phase 3                                                                                                                                                                                                                     |
| 2026-12-03 | Lot 2b : intitulé unique                  | #5       | « Head of QA & SDET Architect » partout ; tests visuels durcis (0 pixel + 1 relance)                                                                                                                                                                                                                                                                    |
| 2026-12-03 | Lot 2b : supports perso                   | #7       | Carte, signature et pass wallet au nouveau titre ; script du guide corrigé (ouvre le fichier local)                                                                                                                                                                                                                                                     |
| 2026-12-03 | Phase 2 : modèle de contenu               | #8       | Données de `shared.js` → `src/data` (TS typé), `portfolio-data.js` généré au build, identique à l'original ; 44 tests verts                                                                                                                                                                                                                             |
| 2026-12-03 | Lot 3a : layout commun                    | #9       | `BaseLayout` + palette et toast uniques ; ⌘K réparé sur Catch My Stack ; captures et DOM identiques                                                                                                                                                                                                                                                     |
| 2026-12-03 | Lot 3b : navigation + polices             | #10      | Barre de navigation globale (maquette validée), logo réel, accueil en hub de liens, barre immobile entre les pages, largeurs harmonisées, défilement du case study corrigé ; polices servies par le site ; 84 tests verts                                                                                                                               |
| 2026-12-03 | Lot 3c : Catch My Stack                   | #11      | Première page en vrai Astro : composant `StackHunter`, module typé, styles limités au composant, `Footer` commun ; −883 lignes dans `shared.js` et `style.css` ; réinitialisation réparée ; captures identiques ; 90 tests verts                                                                                                                        |
| 2026-12-03 | Lot 3d : Projets                          | #12      | Cartes et sections dans `src/data/projects.ts`, composant `ProjectCard`, compteurs calculés ; filtre collant réparé ; captures, survols et DOM identiques ; 98 tests verts                                                                                                                                                                              |
| 2026-12-03 | Lot 3e : Formations                       | #13      | Catalogue, cours et programme dans `src/data/formations.ts`, chiffres et durée calculés, module de page typé ; bouton Retour réparé ; captures et vue du cours identiques ; 108 tests verts                                                                                                                                                             |
| 2026-12-03 | Lot 3f : Parcours                         | #14      | Postes, chiffres clés et compétences dans `src/data`, périodes calculées, timeline en module typé ; flou de Catch My Stack rétabli sur Safari < 18 ; captures, timeline et DOM identiques ; 118 tests verts                                                                                                                                             |
| 2026-12-03 | Lot 3g : Accueil                          | #15      | Accueil rendu depuis `src/data/home.ts`, formulaire de contact en composant global, menu du CV en module typé ; aperçu YouTube et styles morts supprimés ; flou rétabli dans Chrome (Catch My Stack, timeline) ; captures, survols et DOM identiques ; 134 tests verts                                                                                  |
| 2026-12-03 | Lot 3h : Case study TMS                   | #16      | Contenu structuré dans `src/data/case-study.ts`, chapitres et exemples de code en composants, sommaire en module typé, `case-study.css` et 35 styles inline intégrés à la page ; `src/legacy/` supprimé ; captures, texte, styles calculés et comportements identiques ; 142 tests verts                                                                |
| 2026-12-03 | Blog : le case study devient un article   | #17      | Collection MDX, index, RSS, page article long format (Inter, auteur, temps de lecture, sommaire, progression, partage, carte auteur), JSON-LD et Open Graph ; vrais logos Jira / SonarQube / Infisical ; vidéos avec aperçu et chargement à la lecture ; « Blog » dans la navigation et sur l'accueil, case study retiré de l'accueil ; 162 tests verts |
| 2026-12-03 | Lot 7a : accueil et projets               | #19      | Catch My Stack retiré des liens ; projets en problème / solution / résultat avec visuels et logos, sans filtre, descriptions corrigées ; accueil en hub simplifié (choisi entre deux versions) et nouveau pitch ; puces du parcours homogénéisées ; menu du CV en composant ; 170 tests verts                                                           |
| 2026-12-03 | Lot 3i : socle partagé                    | #20      | `style.css` découpé et compilé, cascade inchangée (0 pixel) ; `shared.js` et `portfolio-data.js` remplacés par des modules typés ; fenêtre QR en composant ; message de refus du formulaire échappé ; 190 tests verts                                                                                                                                   |
| 2026-12-03 | Lots 4a à 4d : socle i18n et site en EN   | #21      | Config i18n Astro, `src/i18n/` (langues, adresses, dictionnaire typé, messages des scripts), composants communs traduits ; accueil, parcours, jeu, projets, formations, blog et article en anglais sous `/en`, en `noindex` et sans lien ; captures FR inchangées                                                                                       |
| 2026-12-03 | Lot 4e : mise en ligne de l'anglais       | #22      | Index de recherche par langue, `hreflang`, CV de la langue de la page en premier, sélecteur affiché et `noindex` retiré ; captures EN ajoutées, captures FR mises à jour pour le sélecteur ; 282 tests verts                                                                                                                                            |
| 2026-12-04 | Lot 7b : corpus du chat                   | #23      | Corpus FR/EN généré depuis les données et les articles (liste blanche, sans code ni coordonnées), scanner de données sensibles bloquant en local et en CI, anonymisation des tiers ; 8 tests                                                                                                                                                            |
| 2026-12-04 | Lot 7c : Worker du chat                   | #24      | Logique du Worker dans `chat/src` (recherche hybride, seuil, consignes, citations vérifiées, masquage, Turnstile, limites, journal anonymisé, purge), branchée à Cloudflare par `chat/worker.ts` ; 21 tests sans compte ; workflow de déploiement prêt, en attente des secrets                                                                          |
| 2026-12-04 | Base du chat et premier déploiement       | #25      | Base D1 `chat` reliée au Worker, erreurs journalisées sans la question ; secrets posés par Anass, Worker déployé par le workflow (123 vecteurs) et vérifié en ligne                                                                                                                                                                                     |
| 2026-12-04 | Lot 7d : panneau de chat                  | #26      | Bouton « Demander » dans la barre, panneau latéral (plein écran sur mobile), palette ⌘K, lien de l'accueil et `#chat` ; code et Turnstile chargés à l'ouverture ; contact pré-rempli quand il n'y a pas de réponse ; 360 tests verts                                                                                                                    |
| 2026-12-16 | Projets : SakOS et atlas                  | #59      | Cartes SakOS et Atlas historique (portail des six atlas) ; problème, solution et résultat alignés d'une carte à l'autre                                                                                                                                                                                                                                 |
| 2026-12-16 | Phase 6 : largeur mobile                  | #60      | Menu du CV ancré à droite sous 680 px : plus de débordement horizontal ; test de largeur sur 4 pages                                                                                                                                                                                                                                                    |
| 2026-12-16 | Phase 5 : déploiement                     | #61      | Actions officielles de Pages après la CI verte de `main`                                                                                                                                                                                                                                                                                                |
| 2026-12-16 | Phase 5 : e2e en CI                       | #62, #63 | Vérificateur de liens, suite Playwright dans le conteneur officiel, références Linux ; job `e2e` requis pour merger                                                                                                                                                                                                                                     |
| 2026-12-16 | Phase 6 : accessibilité                   | #64      | axe-core sur chaque page et fenêtre, focus piégé et rendu, fenêtres fermées inertes, contrastes, focus visible, moins d'animations sur demande                                                                                                                                                                                                          |
| 2026-12-16 | Phase 6 : images                          | #65      | Portrait en AVIF/WebP aux tailles affichées, logos des entreprises redimensionnés                                                                                                                                                                                                                                                                       |
| 2026-12-16 | Phase 6 : vidéos                          | #66      | Démos lues seulement à l'écran ; repli MP4 restant (#36)                                                                                                                                                                                                                                                                                                |
| 2026-12-16 | Phase 6 : SEO                             | #67      | Sitemap, `robots.txt`, 404 FR/EN, JSON-LD `Person`, image d'aperçu par page                                                                                                                                                                                                                                                                             |
| 2026-12-16 | 7 bis : outils et activité                | #68, #69 | Outils de chaque poste sous la timeline, activité GitLab mensuelle sur la carte Anatec                                                                                                                                                                                                                                                                  |
| 2026-12-16 | Phase 5 : Lighthouse CI                   | #70      | Lighthouse sur 7 pages, mobile ; police du texte préchargée ; performance à 90 suivie dans #71                                                                                                                                                                                                                                                          |
| 2026-12-16 | 7 bis : calendrier d'activité             | #73      | Activité GitLab en calendrier de contributions (une case par jour, 4 niveaux), défilant sur mobile                                                                                                                                                                                                                                                      |
| 2026-12-16 | Phase 6 : performance mobile à 90         | #74      | Fondus d'entrée retirés et détection du clavier Apple dans le head : le texte principal est peint dès la première image ; budget Lighthouse à 90 partout                                                                                                                                                                                                |
