# Étude du site et de l'architecture

_Réalisée le 2026-12-03 sur la branche `chore/phase-0-cleanup`. Référence comparée : https://brandonv.fr/_

Mesures prises avec Playwright (Chromium, 1440×900) sur le serveur local et sur le site de référence en production.

---

## 1. Synthèse

Le site a **plus de fond** que la référence : case study TMS avec 8 vidéos, recherche plein texte ⌘K, timeline interactive, mini-jeu Stack Hunter, métriques. Il est aussi **mieux construit pour le SEO** : une page HTML statique par URL, un `<title>` par page, contre une SPA React à l'HTML vide pour la référence.

La référence est en revanche **plus claire** : navigation globale persistante, switch FR/EN visible, accueil à 2 boutons, visuels sur chaque projet, intitulé de poste cohérent partout.

**Conclusion :** garder notre fond et notre architecture statique (Astro va la renforcer), et reprendre de la référence la clarté de navigation, la hiérarchie de l'accueil, les visuels projets et l'i18n. Ne **pas** passer en SPA.

---

## 2. Comparatif technique

| Critère                              | brandonv.fr                                   | Notre site (actuel)                                         | Cible (Astro)                     |
| ------------------------------------ | --------------------------------------------- | ----------------------------------------------------------- | --------------------------------- |
| Rendu                                | SPA React + Vite, HTML initial de 1,6 Ko vide | HTML statique écrit à la main                               | HTML statique généré par page     |
| `<title>` par page                   | ❌ identique partout                          | ✅                                                          | ✅                                |
| JS                                   | 355 Ko (1 bundle)                             | `shared.js` 113 Ko non minifié, chargé sur toutes les pages | Îlots par page, minifiés          |
| CSS                                  | 30 Ko                                         | `style.css` 95 Ko + `case-study.css` 19 Ko, partout         | Découpé et scopé par composant    |
| i18n                                 | ✅ FR/EN (toggle dans le header)              | ❌ FR seul (CV EN existe)                                   | ✅ FR à `/`, EN à `/en/`          |
| Navigation                           | Header persistant, page active surlignée      | Pas de nav : bouton « ← Accueil » seulement                 | Header persistant + switch langue |
| OG / Twitter / canonical             | ✅                                            | ❌                                                          | ✅                                |
| robots.txt / sitemap                 | ✅                                            | ❌                                                          | ✅                                |
| Polices                              | Google Fonts CDN                              | Google Fonts CDN                                            | Auto-hébergées                    |
| Images                               | 1 photo par page                              | Portrait PNG 916 Ko                                         | AVIF/WebP responsive (~60 Ko)     |
| Hébergement                          | Cloudflare                                    | GitHub Pages (repo entier publié)                           | GitHub Pages (`dist/` uniquement) |
| Erreurs console                      | —                                             | 0 sur les 4 pages testées ✅                                | 0, garanti par les tests E2E      |
| Images sans `alt` / boutons sans nom | —                                             | 0 ✅                                                        | Garanti par axe en CI             |

Poids et requêtes mesurés en local (chaque page chargée seule, en Chromium) :

| Page           | Requêtes | Poids                                           |
| -------------- | -------- | ----------------------------------------------- |
| Accueil        | 10       | ~0,1 Mo                                         |
| Parcours       | 13       | ~1,1 Mo                                         |
| Projets        | 8        | ~1,2 Mo                                         |
| Case study TMS | 28       | ~0,4 Mo au chargement (vidéos chargées ensuite) |

---

## 3. Constats UX et contenu (par priorité)

### P1 — Positionnement incohérent

Le même profil porte trois intitulés différents :

- Accueil (hero) : **« Senior QA Engineer | Test Automation »**
- `<title>` et meta description : **« Senior SDET Architect & Builder »**
- Timeline (poste actuel) : **« Head of QA / Lead SDET Architect »**

Un recruteur doit lire le même intitulé partout. → Choisir **un** titre principal et une accroche, définis une seule fois dans `profile` (Phase 2). _Décision à prendre par toi._

### P1 — Pas de navigation globale

Les sous-pages n'ont qu'un bouton « ← Accueil ». On ne peut pas aller de Parcours à Projets sans repasser par l'accueil. La référence a un header fixe avec la page active surlignée et le switch FR/EN.
→ Composant `Header.astro` dans le layout commun (Phase 3), avec : logo/nom, Parcours, Projets, Formations, Case study, recherche ⌘K et FR/EN.

### P1 — Accueil surchargé

L'accueil empile 9 boutons sur 6 lignes, avec 4 styles visuels différents (social, navigation, mis en avant, CV/contact). Rien n'indique quoi faire en premier. La référence propose 2 actions.
→ Une fois le header en place, l'accueil peut se limiter à : **1 CTA principal** (Me contacter), **1 secondaire** (Télécharger le CV) et **1 vitrine** (la case study TMS, ton meilleur atout). Les liens de navigation passent dans le header.

### P2 — Projets sans visuels

Les cartes projets sont du texte seul, alors que la référence montre une capture par projet, ce qui attire l'œil tout de suite. Les vidéos TMS existent déjà : on peut en tirer des images d'aperçu.
→ Champ `cover` dans la collection `projects` (Phase 2), avec des images optimisées par Astro.

### P2 — Métriques sans contexte

« 2 500+ défauts critiques évités », « 30+ projets livrés », « -90 % de temps de test manuel » : pour un public QA ou tech, un chiffre sans périmètre ni période peut paraître gonflé. La correction récente du _Bug Escape Rate_ (69 % → 8 %) montre que ces chiffres sont suivis de près.
→ Associer à chaque métrique une ligne de contexte (où, sur quelle période, mesurée comment), ou un lien vers la case study.

### P2 — Parcours : la stack par poste

La référence affiche des tags techno sous chaque poste. Chez nous, les liens stack ↔ expérience existent déjà dans les données de Stack Hunter (`shared.js`), mais la timeline ne les montre pas.
→ Réutiliser ces liens pour afficher les tags sous chaque poste (Phase 2/3).

### P3 — Touche personnelle authentique

La référence a un widget « J'écoute en ce moment » (Spotify). Notre équivalent, plus pertinent pour un profil QA/SDET, c'est **l'activité GitLab**. Les données sont déjà dans `data/activity/anatec.json` : 2 636 contributions sur 210 jours actifs, de 31/mois en janvier à 466/mois en novembre 2026.
→ Bandeau d'activité (heatmap ou mini-graphique) sur la carte Anatec de la timeline (Phase 2/3).

### P3 — Accessibilité du mouvement

Le fond animé, l'effet spotlight, le jeu et les vidéos en lecture auto ignorent `prefers-reduced-motion`. → Phase 6.

---

## 4. Ce qu'il faut garder (nos points forts)

- **Recherche ⌘K plein texte** : rare sur un portfolio, et elle montre un vrai savoir-faire.
- **Case study TMS + 8 vidéos** : la meilleure preuve de compétence du site, à mettre plus en avant.
- **Timeline interactive** et **métriques** (une fois contextualisées).
- **Stack Hunter** : original, mémorable.
- **Identité visuelle sombre façon Linear** : cohérente et soignée, on ne la change pas pendant la migration.
- **QR code / carte digitale** : utile en événement.

---

## 5. Architecture actuelle : problèmes et cible

Détails dans la roadmap (`docs/ROADMAP.md`). En résumé :

| Problème                                            | Conséquence                                                 | Réponse (phase)                                      |
| --------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| `<head>`, top bar et footer copiés dans 6 pages     | Chaque changement se fait 6 fois et des écarts apparaissent | Layout + composants Astro (P1, P3)                   |
| Contenu dupliqué : HTML + `SEARCH_INDEX`            | La recherche se désynchronise des pages                     | Content collections + index de recherche généré (P2) |
| `shared.js` monolithe (2 773 lignes) chargé partout | JS inutile sur chaque page, difficile à maintenir           | Modules par page/composant (P3)                      |
| `style.css` monolithe (4 392 lignes)                | Effets de bord entre pages                                  | Tokens + CSS scopé (P3)                              |
| Aucun build, lint ni test                           | Les régressions passent en prod sans être vues              | Outillage + Playwright + CI (P1, P5)                 |
| Tout le repo est publié                             | Fichiers internes exposés                                   | Déploiement de `dist/` seulement (P5)                |
