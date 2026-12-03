/**
 * TMS case study (/tms-case-study): the structured parts of the article. The prose of each
 * chapter stays in the page; texts mark their bold parts with **…** and their code with `…`.
 */

export interface Logo {
  src: string;
  alt: string;
}

export type Tone = 'purple' | 'blue' | 'green' | 'cyan' | 'yellow';

/** The 8 recorded demos, in public/showcase_videos */
export const showcases = [
  {
    video: '01_dashboard_showcase.webm',
    window: "Vue d'Ensemble & Tendance Temporelle KPI",
    module: 'Cockpit Exécutif',
    title: 'Tableau de Bord Global & Courbes Temporelles Multi-Périodes',
    summary:
      "Vue d'ensemble de la santé des tests : taux de réussite consolidé, volume de scénarios exécutés, durée moyenne des runs et courbes d'évolution temporelle dynamique.",
    gains: {
      time: "Élimine le besoin de compiler manuellement des rapports de tests épars. La vision d'ensemble du statut de la release est accessible en **1 seconde** au lieu de 20 minutes d'inspection manuelle.",
      analysis:
        "Bascule instantanée de la perspective temporelle (**7 jours**, **30 jours**, **3 mois**, **Tout l'historique**) pour identifier immédiatement si une dégradation de qualité est ponctuelle ou structurelle.",
      performance:
        "Détection immédiate des dérives de durée d'exécution globale du pipeline CI, permettant d'intervenir avant que le temps de build ne pénalise la vélocité de l'équipe dev.",
    },
    tools: {
      logos: [
        { src: '/icons/playwright.svg', alt: 'Playwright' },
        { src: '/icons/gitlab.svg', alt: 'GitLab' },
      ],
      title: 'Playwright & GitLab',
      text: 'Agrège les événements envoyés par le **Custom Reporter Playwright** et les webhooks de fin de pipeline de **GitLab CI** dans un datastore de séries temporelles.',
    },
  },
  {
    video: '02_details_failed_test_showcase.webm',
    window: "Diagnostic d'Échec, Stacktrace & Artefacts",
    module: "Diagnostic d'Incident",
    title: "Diagnostic Chirurgical d'Échec : Gherkin, Stacktrace & Artefacts",
    summary:
      "Lorsqu'un test échoue en CI, la vue détail isole l'étape Gherkin exacte en faute, affiche la stacktrace technique complète, la vidéo de la session et la capture d'écran horodatée.",
    gains: {
      time: "Fin du téléchargement de lourdes archives de traces ou de la reproduction manuelle en local. Le développeur visualise le moment précis de l'échec directement dans son navigateur en **10 secondes**.",
      analysis:
        "L'erreur est contextualisée en langage naturel (l'étape fonctionnelle Gherkin en rouge) plutôt que par un sélecteur CSS brut. Développeurs et PO savent immédiatement s'il s'agit d'un bug métier ou technique.",
      performance:
        "Le profiling pas-à-pas affiche le temps consommé par chaque step Gherkin (en millisecondes), permettant d'isoler les requêtes API ou animations lentes qui ralentissent la suite de tests.",
    },
    tools: {
      logos: [
        { src: '/icons/playwright.svg', alt: 'Playwright' },
        { src: '/icons/gitlab.svg', alt: 'GitLab' },
      ],
      title: 'Playwright & Artefacts CI',
      text: 'Connecté directement aux **artefacts de build GitLab CI** et aux traces Playwright, avec anonymisation dynamique des données à la volée.',
    },
  },
  {
    video: '03_history_showcase.webm',
    window: 'Historique Multi-Runs & Déclencheur Comparatif',
    module: 'Traçabilité CI/CD',
    title: 'Historique Chronologique Multi-Runs & Déclencheur Comparatif',
    summary:
      "Journal consolidé de toutes les exécutions de pipeline avec filtrage par branche, environnement et statut, doté d'une sélection multi-runs intuitive et d'une barre d'action flottante.",
    gains: {
      time: "Permet de sélectionner deux passages de pipeline quelconques (ex: run d'hier vs run d'aujourd'hui) et de déclencher leur comparaison différentielle sans aucune manipulation de fichiers.",
      analysis:
        "Affiche la corrélation entre les runs et les événements Git (commit, auteur, branche de refonte Vue 3 vs branche master), offrant une traçabilité totale sur l'origine des régressions.",
      performance:
        "Surveillance de la stabilité au fil des exécutions successives : détection précoce des tests instables (flaky) qui oscillent entre pass et fail d'un run à l'autre sans modification de code.",
    },
    tools: {
      logos: [{ src: '/icons/gitlab.svg', alt: 'GitLab' }],
      title: 'GitLab CI Pipelines API',
      text: 'Synchronisé en continu avec les métadonnées de pipelines de **GitLab CI** via API REST et événements webhooks sécurisés.',
    },
  },
  {
    video: '04_compare_showcase.webm',
    window: 'Comparateur Intelligent de Runs (Diff N-1 vs N)',
    module: 'Analyse Différentielle',
    title: 'Comparateur Intelligent de Runs : Détection des Régressions et Deltas',
    summary:
      'Le moteur différentiel confronte deux exécutions distinctes (Run N-1 vs Run N) et isole automatiquement les régressions pures, les corrections effectives et les écarts de durée.',
    gains: {
      time: "Évite de relire la totalité d'un rapport de 150 tests : le comparateur n'affiche que les **deltas réels**, réduisant le temps d'analyse de release de 45 minutes à **3 minutes**.",
      analysis:
        'Distinction nette entre les vraies régressions (tests passants devenus KO), les tests réparés (tests KO redevenus passants) et les tests stables. La causalité de la Merge Request est indiscutable.',
      performance:
        "Matrice différentielle de durée : met en évidence les scénarios dont le temps d'exécution a augmenté significativement (+15s) suite à l'introduction d'un nouveau composant ou d'une requête non optimisée.",
    },
    tools: {
      logos: [{ src: '/icons/playwright.svg', alt: 'Playwright' }],
      title: 'Moteur Différentiel TMS',
      text: 'Moteur de calcul interne au TMS réalisant la jointure par empreinte unique de scénario (`ScenarioSignature`) en mémoire O(N).',
    },
  },
  {
    video: '05_testplan_showcase.webm',
    window: 'Plan de Test & Living Documentation Gherkin',
    module: 'Référentiel Métier Vivant',
    title: 'Arborescence Interactive du Plan de Test & Rendu Gherkin Live',
    summary:
      "Synchronisation bidirectionnelle avec le dépôt Git : navigation fluide dans l'arborescence des dossiers de tests, visualisation des fichiers `.feature` avec coloration syntaxique et statut de passage associé.",
    gains: {
      time: 'Supprime toute double maintenance de documentation de test. Les fichiers `.feature` constituent simultanément la spécification et le code exécutable, garantissant **zéro désynchronisation**.',
      analysis:
        "Permet aux Product Owners et Business Analysts de relire directement les règles de gestion et d'auditer la couverture fonctionnelle sans installer Node.js ni ouvrir un IDE.",
      performance:
        "Permet de cibler l'exécution de sous-ensembles précis grâce aux tags Gherkin (`@smoke`, `@critical`, `@visual`) directement visualisables dans l'arborescence.",
    },
    tools: {
      logos: [
        { src: '/icons/cucumber.svg', alt: 'Cucumber' },
        { src: '/icons/playwright.svg', alt: 'Playwright' },
      ],
      title: 'Gherkin & Playwright-BDD',
      text: "Parser AST Gherkin natif interconnecté avec le référentiel de code Git et corrélé aux résultats d'exécution Playwright.",
    },
  },
  {
    video: '06_quality_code_showcase.webm',
    window: 'Qualité de Code, Couverture & Audits Production',
    module: 'Ingénierie Logicielle',
    title: 'Surveillance de la Qualité de Code, Couverture & Audits de Production',
    summary:
      "Suivi continu de la santé du code source : courbes d'évolution de la couverture de tests (Jest/Vitest/Playwright), modale d'audits de production (sécurité, conformité, performance) et filtrage par typologie de dépôt.",
    gains: {
      time: 'Unifie sur un écran unique les métriques de qualité statique et dynamique, évitant de naviguer entre SonarQube, les rapports de couverture et les dashboards Lighthouse.',
      analysis:
        'Mise en perspective de la couverture unitaire par rapport aux tests E2E pour repérer les zones de code insuffisamment protégées (pyramide de tests équilibrée).',
      performance:
        'Surveillance des scores de performance en production (Core Web Vitals, temps de réponse serveur) permettant de détecter les régressions de chargement avant le déploiement général.',
    },
    tools: {
      logos: [
        { src: '/icons/sonarqube.svg', alt: 'SonarQube' },
        { src: '/icons/vitest.svg', alt: 'Vitest' },
      ],
      title: 'SonarQube & LCOV',
      text: "Connecteur d'ingestion des rapports **LCOV / Cobertura** et synchronisation avec les Quality Gates **SonarQube**.",
    },
  },
  {
    video: '07_dora_bugs_and_coverage_showcase.webm',
    window: 'DORA Metrics, MTTR & Couverture par Epic',
    module: 'Métriques DORA & Delivery',
    title: 'Pilotage des DORA Metrics, Escape Rate & Répartition par Epic',
    summary:
      "Mesure scientifique de la performance de livraison logicielle : Mean Time to Restore (MTTR de 59j à 9,5j), Taux d'échappement des anomalies (Bug Escape Rate réduit de 69% à 8%) et donut de couverture par Epic Jira.",
    gains: {
      time: "Génération instantanée des KPI de gouvernance pour les revues de sprint et comités de direction, remplaçant des heures d'extraction manuelle de tickets Jira et de logs CI.",
      analysis:
        "Démontre scientifiquement l'effondrement du Bug Escape Rate (chute de **69% à 8%** et continuant de s'améliorer au fil des sprints) et identifie immédiatement les Epics métier les moins couvertes.",
      performance:
        'Accélération spectaculaire du MTTR : sur les périmètres les plus critiques, le temps moyen de résolution des anomalies est passé de **59 jours à 9,5 jours**. Les équipes détectent et corrigent les anomalies dès le pipeline CI au lieu de subir de longs cycles de débogage tardifs.',
    },
    tools: {
      logos: [
        { src: '/icons/gitlab.svg', alt: 'GitLab' },
        { src: '/icons/jira.svg', alt: 'Jira' },
      ],
      title: 'GitLab & Jira API',
      text: "Croisement automatisé des webhooks de déploiement **GitLab CI** et des tickets d'anomalies de l'API REST **Jira**.",
    },
  },
  {
    video: '08_pause_qafe_showcase.webm',
    window: 'Pause QAfé & Chasse aux Bugs Gamifiée',
    module: 'Culture Qualité & Gamification',
    title: '"Pause QAfé" : Sensibilisation Gamifiée & Éradication des Bugs Réels',
    summary:
      "Une approche ludique innovante : pendant les pauses café, développeurs et testeurs peuvent écraser les bugs qui apparaissent à l'écran. Au clic et au survol, chaque bug révèle sa véritable carte d'identité issue d'un test défaillant ou flaky dans le run en cours !",
    gains: {
      time: "Transforme la corvée d'analyse des tests instables en une activité collective rapide et engageante durant les temps informels de l'équipe.",
      analysis:
        "Désamorce la frustration liée aux tests défaillants en exposant visuellement leurs métadonnées réelles (stacktrace, composant, date d'apparition) de façon pédagogique.",
      performance:
        "Stimule une dynamique collective d'éradication de la flakiness : l'équipe vise un score de \"zéro bug à l'écran\", contribuant activement à la propreté du pipeline CI.",
    },
    tools: {
      logos: [
        { src: '/icons/playwright.svg', alt: 'Playwright' },
        { src: '/icons/jira.svg', alt: 'Jira' },
      ],
      title: 'Flux Événements TMS',
      text: "Générateur d'entités temps réel branché sur le flux des derniers runs Playwright et les anomalies extraites de Jira.",
    },
  },
] as const satisfies readonly {
  video: string;
  window: string;
  module: string;
  title: string;
  summary: string;
  gains: { time: string; analysis: string; performance: string };
  tools: { logos: readonly Logo[]; title: string; text: string };
}[];

/** Chapters and showcases are numbered on two digits (01, 02…) */
export const twoDigits = (index: number) => String(index + 1).padStart(2, '0');

export const heroBadges = [
  { label: '🚀 Case Study Architecture & Ingénierie SDET' },
  { label: 'Playwright-BDD • Living Doc', tone: 'cyan' },
  { label: `${showcases.length} Showcases Vidéo Live`, tone: 'green' },
  { label: 'Écosystème FinTech & Banking' },
] as const satisfies readonly { label: string; tone?: Tone }[];

/** Tools and practices listed under the author */
export const stack = [
  { label: 'Playwright-BDD', icon: { src: '/icons/playwright.svg', alt: 'Playwright' } },
  { label: 'Gherkin (#fr)', icon: { src: '/icons/cucumber.svg', alt: 'Cucumber Gherkin' } },
  { label: 'GitLab CI/CD', icon: { src: '/icons/gitlab.svg', alt: 'GitLab CI/CD' } },
  { label: 'Jira API', icon: { src: '/icons/jira.svg', alt: 'Jira Software' } },
  { label: 'SonarQube', icon: { src: '/icons/sonarqube.svg', alt: 'SonarQube' } },
  { label: 'TypeScript', icon: { src: '/icons/typescript.svg', alt: 'TypeScript' } },
  { label: 'Vue 3 / Tailwind 4', icon: { src: '/icons/vuejs.svg', alt: 'Vue.js' } },
  { label: 'Cloudflare Zero Trust', icon: { src: '/icons/cloudflare.svg', alt: 'Cloudflare' } },
  { label: 'Infisical', icon: { src: '/icons/infisical.svg', alt: 'Infisical' } },
  { label: 'Multi-Project Design' },
  { label: 'DORA Metrics' },
] as const satisfies readonly { label: string; icon?: Logo }[];

export const chapters = [
  {
    id: 'contexte',
    toc: 'Contexte & Défi',
    title: 'Contexte Général & Genèse du Projet',
    summary:
      "Passer d'une suite de tests monolithique isolée à une plateforme collaborative unifiée, reliant en continu le code source, la CI/CD et le Métier.",
  },
  {
    id: 'tms-architecture',
    toc: 'Architecture du Cockpit',
    title: 'Architecture Système de la Plateforme QA Dashboard',
    summary:
      "Comment le cockpit a été modélisé pour ingérer, corréler et restituer des milliers d'exécutions de tests sans aucune latence.",
  },
  {
    id: 'ecosysteme',
    toc: 'Interconnexion Outils',
    title: "Interconnexion d'Outils : Le Hub Central d'Ingénierie",
    summary:
      "Comment le QA Dashboard s'interface avec Playwright, GitLab CI, Jira et SonarQube pour automatiser la collecte d'informations.",
  },
  {
    id: 'framework-bdd',
    toc: 'Socle Playwright-BDD',
    title: "Le Socle d'Automatisation Playwright-BDD",
    summary:
      'Comment le framework a été architecturé pour absorber la migration Vue 2 vers Vue 3 Tailwind 4 sans casser les tests.',
  },
  {
    id: 'showcases',
    toc: `${showcases.length} Vidéos Showcases`,
    title: `Les ${showcases.length} Showcases Vidéo en Action & Analyse des Gains`,
    summary:
      "Démonstrations complètes des modules de la plateforme enregistrées en direct, accompagnées de l'explication détaillée des gains de temps, d'analyse et de performance.",
  },
  {
    id: 'gains-synthese',
    toc: 'Synthèse des Gains',
    title: 'Synthèse des Gains : Temps, Analyse & Performance',
    summary:
      "Mesure concrète de l'impact de la plateforme sur la vélocité de l'équipe et la qualité du produit livré.",
  },
  {
    id: 'bilan',
    toc: 'Bilan & ROI',
    title: "Bilan Consolidé & Enseignements d'Architecture",
    summary:
      "Retour d'expérience sur la posture de l'ingénieur SDET moderne : du simple scripteur de tests au bâtisseur de plateformes de qualité.",
  },
] as const satisfies readonly { id: string; toc: string; title: string; summary: string }[];

export type ChapterId = (typeof chapters)[number]['id'];

export const keyFigures = [
  {
    value: '151+',
    tone: 'purple',
    label: 'Scénarios BDD E2E',
    detail: 'Desktop Chromium & Mobile iPhone 14 à 100% passants en CI',
  },
  {
    value: '194',
    tone: 'blue',
    label: 'Snapshots Visuels A/B',
    detail: 'Chaînage screens1 (Vue 2) vers screens2 (Vue 3 Tailwind 4)',
  },
  {
    value: '100%',
    tone: 'green',
    label: 'Living Documentation',
    detail: 'Spécifications en Gherkin français (# language: fr) compréhensibles par le Métier',
  },
  {
    value: '0%',
    tone: 'purple',
    label: 'Flakiness Résiduelle',
    detail: 'Locators polymorphes .or() et neutralisation des micro-animations CSS',
  },
  {
    value: '>99%',
    tone: 'green',
    label: "Gain d'Effort d'Ingénierie",
    detail: 'Orchestration assistée par IA avec protocole de rebase sans conflit',
  },
  {
    value: String(showcases.length),
    tone: 'blue',
    label: 'Showcases Vidéo Live',
    detail: 'Démonstrations complètes des modules de la plateforme en conditions réelles',
  },
] as const satisfies readonly { value: string; tone: Tone; label: string; detail: string }[];

/** How each tool feeds the cockpit */
export const integrations = [
  {
    icon: { src: '/icons/playwright.svg', alt: 'Playwright' },
    title: 'Playwright & BDD',
    kind: "Framework d'Automatisation E2E",
    badge: 'Custom Reporter',
    tone: 'purple',
    flow: "Résultats d'étapes Gherkin, durée sub-seconde par step, stacktraces d'erreur, captures d'écran, vidéos WebM, traces Playwright (.zip).",
    trigger: 'Événements `onTestEnd` et `onEnd` du Reporter Playwright exécuté en fin de suite.',
    value:
      "Visualisation instantanée de l'étape métier défaillante, replay vidéo in-browser et arborescence du Plan de Test toujours synchronisée avec Git.",
  },
  {
    icon: { src: '/icons/gitlab.svg', alt: 'GitLab CI' },
    title: 'GitLab CI/CD',
    kind: 'Orchestrateur de Pipeline & Runners',
    badge: 'Pipeline Webhook',
    tone: 'green',
    flow: 'Pipeline ID, Commit SHA, branche source/cible, numéro de Merge Request, auteur, runner ID et environnement cible (DEV, DEV-VUE3, STAGING).',
    trigger: 'GitLab Pipeline Events Webhook déclenché lors du statut `success` ou `failed`.',
    value:
      "Corrélation immédiate entre un échec de test et le commit exact qui l'a introduit, sans nécessiter d'ouvrir la console GitLab.",
  },
  {
    icon: { src: '/icons/jira.svg', alt: 'Jira' },
    title: 'Jira Software',
    kind: 'Gestion de Projet & Bug Tracking',
    badge: 'REST API & Tags',
    tone: 'blue',
    flow: "Identifiants d'User Stories (`@jira:US-123`), Epics métier (`@epic:onboarding`), statuts des anomalies et dates de résolution.",
    trigger:
      "Extraction des tags Gherkin par le parser AST et synchronisation planifiée avec l'API REST Jira.",
    value:
      "Calcul automatique de la couverture fonctionnelle par Epic (graphique donut), suivi du MTTR (chute spectaculaire de 59 jours à 9,5 jours) et du taux d'échappement des anomalies (Bug Escape Rate réduit de 69% à 8%).",
  },
  {
    icon: { src: '/icons/sonarqube.svg', alt: 'SonarQube' },
    title: 'SonarQube & Audits Prod',
    kind: 'Qualité de Code & Conformité',
    badge: 'Sonar API & LCOV',
    tone: 'yellow',
    flow: 'Rapports de couverture unitaire/composants (LCOV/Cobertura), scores de Quality Gate, indicateurs de vulnérabilité et audits de performance web.',
    trigger: "Webhook de fin d'analyse SonarQube et jobs d'audits planifiés en staging/production.",
    value:
      'Vision panoramique combinant la santé statique du code (dette, sécurité) et la validation dynamique E2E sur une seule et même page.',
  },
] as const satisfies readonly {
  icon: Logo;
  title: string;
  kind: string;
  badge: string;
  tone: Tone;
  flow: string;
  trigger: string;
  value: string;
}[];

/** Before / after table of the gains */
export const gains = [
  {
    axis: '⚡ Temps de Diagnostic',
    before:
      'Téléchargement manuel des logs CI de 2 000 lignes et reproduction en local (~30 min par incident).',
    after:
      'Étape Gherkin surlignée en rouge, vidéo rejouable et capture en un clic sur le dashboard.',
    result: 'Temps divisé par 6 (< 5 min)',
  },
  {
    axis: '⚡ Analyse de Régression',
    before: 'Comparaison mentale entre deux exécutions sans historique consolidé.',
    after: 'Comparateur de Runs N-1 vs N affichant instantanément la matrice des deltas.',
    result: 'Isolation immédiate de la MR en faute',
  },
  {
    axis: '🔬 Collaboration PO / Métier',
    before: 'Code TypeScript impératif illisible pour le Produit ; documentation Jira obsolète.',
    after: 'Living Documentation en français (# language: fr) synchronisée en direct avec Git.',
    result: '100% de compréhension partagée',
  },
  {
    axis: '🚀 Résilience aux Refontes',
    before: 'Casse systématique des sélecteurs lors des migrations graphiques (Vue 2 ➔ Vue 3).',
    after:
      'Locators polymorphes `.or()` absorbant les 3 états graphiques sans duplication de test.',
    result: 'Zéro refactor de test lors de la bascule Tailwind 4',
  },
  {
    axis: '🚀 Stabilité & Durée de Run',
    before:
      "Ancienne suite fragile nécessitant **6 à 8 heures d'exécution quotidienne**, flakiness élevé et blocage des livraisons.",
    after:
      'Suite Playwright parallélisée en quelques minutes, synchronisation déterministe `waitForNoLoadersAndNoBlur`.',
    result: '0% de flakiness & runs divisés par 30',
  },
  {
    axis: '🎯 Détection de Bugs & ROI',
    before:
      'Bugs fonctionnels découverts tardivement en staging ou par les utilisateurs en production ; ROI de test faible.',
    after:
      "Interception précoce de dizaines d'anomalies critiques dès les Merge Requests (adhésions, KYC, fiscalité, rachats).",
    result: 'Bugs bloquants stoppés avant la prod',
  },
  {
    axis: '📊 Pilotage DORA & Delivery',
    before: "Statistiques globales de build CI sans corrélation métier ni suivi d'incidents.",
    after:
      "Cockpit DORA complet (MTTR réduit de 59j à 9,5j, Escape Rate passé de 69% à 8%, couverture d'Epics Jira).",
    result: 'Gouvernance data-driven pour le Management',
  },
] as const satisfies readonly { axis: string; before: string; after: string; result: string }[];
