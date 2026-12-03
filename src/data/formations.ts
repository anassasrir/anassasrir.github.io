import type { Localized } from '../i18n';
import type { LocalizedSearchText } from './types';

export interface Video {
  /** YouTube video id */
  id: string;
  num: string;
  /** Title of the video on YouTube, in French like the course */
  title: string;
  shortTitle: Localized;
  /** mm:ss */
  duration: string;
  description: Localized;
  github: string;
}

/** YouTube id of the course playlist */
export const playlistId = 'PL4BtVtsdnzadpYqpzXNrArRKXiG1MI6nH';

export const playlistUrl = `https://youtube.com/playlist?list=${playlistId}&si=esxQyFSGFNbqq2zQ`;

/** Watch page of a video, as part of the playlist */
export const videoUrl = (videoId: string, index: number) =>
  `https://www.youtube.com/watch?v=${videoId}&list=${playlistId}&index=${index + 1}`;

/** "Framework de tests automatisés" course, in playlist order */
export const playlist = [
  {
    id: 'BrR5-HWPjwE',
    num: '01',
    title: 'Framework de tests automatisés #1 — Préparer son environnement',
    shortTitle: { fr: '01 • Préparer son environnement', en: '01 • Set up your environment' },
    duration: '14:28',
    description: {
      fr: "Introduction aux prérequis et installation de l'outillage : Java JDK, Maven, environnement de développement (IDE) et plugins indispensables pour Cucumber et Selenium.",
      en: 'Introduction to the prerequisites and tooling setup: Java JDK, Maven, development environment (IDE) and the essential plugins for Cucumber and Selenium.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'PVvn2u_ZgcA',
    num: '02',
    title: 'Framework de tests automatisés #2 — Créer son projet',
    shortTitle: { fr: '02 • Créer son projet Maven', en: '02 • Create your Maven project' },
    duration: '11:50',
    description: {
      fr: "Initialisation propre d'un projet Maven standardisé, structuration des dossiers de test (src/test/java, src/test/resources) et ajout des dépendances Selenium et Cucumber dans le pom.xml.",
      en: 'Clean setup of a standard Maven project, layout of the test folders (src/test/java, src/test/resources) and Selenium and Cucumber dependencies in the pom.xml.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'b3edlIf7oNQ',
    num: '03',
    title: 'Framework de tests automatisés #3 — Ecrire son premier test Cucumber',
    shortTitle: {
      fr: '03 • Ecrire son premier test Cucumber',
      en: '03 • Write your first Cucumber test',
    },
    duration: '15:10',
    description: {
      fr: "Rédaction d'un fichier de spécification .feature en syntaxe Gherkin avec les mots-clés Given, When, Then et création du Test Runner JUnit pour piloter l'exécution.",
      en: 'Writing a .feature specification file in Gherkin syntax with the Given, When, Then keywords, and creating the JUnit Test Runner that drives the run.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'udwhtM5A714',
    num: '04',
    title: 'Framework de tests automatisés #4 — Lancer son premier test',
    shortTitle: { fr: '04 • Lancer son premier test', en: '04 • Run your first test' },
    duration: '09:45',
    description: {
      fr: 'Exécution initiale du runner Cucumber, détection des snippets de code manquants et compréhension du cycle de liaison entre scénarios Gherkin et code Java.',
      en: 'First run of the Cucumber runner, spotting the missing code snippets and understanding how Gherkin scenarios bind to Java code.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'YGhasXVpXRU',
    num: '05',
    title: 'Framework de tests automatisés #5 — Implémenter ses premiers steps',
    shortTitle: {
      fr: '05 • Implémenter ses premiers steps',
      en: '05 • Implement your first steps',
    },
    duration: '16:20',
    description: {
      fr: 'Création et implémentation des méthodes de Step Definitions. Automatisation des premières interactions avec le navigateur via Selenium WebDriver et assertions fonctionnelles.',
      en: 'Creating and implementing Step Definition methods. Automating the first browser interactions with Selenium WebDriver and functional assertions.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'x0BA26OivVY',
    num: '06',
    title: "Framework de tests automatisés #6 — Mettre en place l'architecture du Framework",
    shortTitle: { fr: "06 • Mettre en place l'architecture", en: '06 • Set up the architecture' },
    duration: '18:30',
    description: {
      fr: "Conception d'une architecture modulaire, maintenable et scalable. Découpage en packages techniques (utils, pages, stepdefs, runners) et séparation des responsabilités.",
      en: 'Designing a modular, maintainable and scalable architecture. Split into technical packages (utils, pages, stepdefs, runners) with separated responsibilities.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'PkBuQQyC9SI',
    num: '07',
    title: 'Framework de tests automatisés #7 — Hooks: Initier et détruire le test',
    shortTitle: {
      fr: '07 • Hooks : Initier et détruire le test',
      en: '07 • Hooks: set up and tear down the test',
    },
    duration: '13:40',
    description: {
      fr: 'Utilisation des Hooks Cucumber (@Before et @After) pour instancier proprement le WebDriver avant chaque scénario et fermer la session (driver.quit()) après exécution.',
      en: 'Using Cucumber Hooks (@Before and @After) to start the WebDriver cleanly before each scenario and close the session (driver.quit()) afterwards.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'KbSLJizZOQo',
    num: '08',
    title: 'Framework de tests automatisés #8 — Appliquer le Page Object Model',
    shortTitle: {
      fr: '08 • Appliquer le Page Object Model (POM)',
      en: '08 • Apply the Page Object Model (POM)',
    },
    duration: '21:15',
    description: {
      fr: "Mise en œuvre approfondie du design pattern Page Object Model (POM). Encapsulation des localisateurs d'éléments web et exposition de méthodes métiers orientées utilisateur.",
      en: 'In-depth implementation of the Page Object Model (POM) design pattern. Encapsulating web element locators and exposing user-oriented business methods.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'W3D7r5bNR4U',
    num: '09',
    title: 'Framework de tests automatisés #9 — Externaliser la gestion des navigateurs',
    shortTitle: {
      fr: '09 • Gestion dynamique des navigateurs',
      en: '09 • Dynamic browser management',
    },
    duration: '17:05',
    description: {
      fr: "Conception d'un DriverManager / Factory pour sélectionner dynamiquement le navigateur cible via un fichier de configuration externe (config.properties) ou paramètre Maven.",
      en: 'Designing a DriverManager / Factory that picks the target browser dynamically from an external configuration file (config.properties) or a Maven parameter.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'PBC_KXBhfb4',
    num: '10',
    title: 'Framework de tests automatisés #10 — Configurer Chrome',
    shortTitle: { fr: '10 • Configurer Chrome Driver', en: '10 • Configure Chrome Driver' },
    duration: '12:35',
    description: {
      fr: "Configuration avancée de Google Chrome avec ChromeDriver, options personnalisées (ChromeOptions), gestion des arguments headless, résolution d'écrans et sécurité.",
      en: 'Advanced Google Chrome configuration with ChromeDriver, custom options (ChromeOptions), headless arguments, screen resolution and security.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'kKt6f-V8Tn0',
    num: '11',
    title: 'Framework de tests automatisés #11 — Configurer Internet Explorer',
    shortTitle: { fr: '11 • Configurer Internet Explorer', en: '11 • Configure Internet Explorer' },
    duration: '10:15',
    description: {
      fr: 'Gestion des spécificités héritées avec IEDriverServer, configuration des zones de sécurité protégées et gestion des capacités spécifiques sous Windows.',
      en: 'Handling legacy specifics with IEDriverServer, configuring protected security zones and Windows-specific capabilities.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'TaEaRDezm-k',
    num: '12',
    title: 'Framework de tests automatisés #12 — Configurer Firefox Driver',
    shortTitle: {
      fr: '12 • Configurer Firefox (GeckoDriver)',
      en: '12 • Configure Firefox (GeckoDriver)',
    },
    duration: '11:40',
    description: {
      fr: 'Intégration et configuration de Mozilla Firefox avec GeckoDriver, profils personnalisés, gestion des certificats SSL et exécution multi-navigateur transparente.',
      en: 'Integrating and configuring Mozilla Firefox with GeckoDriver, custom profiles, SSL certificates and seamless cross-browser runs.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: '9Y7MxDZ-00U',
    num: '13',
    title: 'Framework de tests automatisés #13 — Configurer Microsoft Edge',
    shortTitle: { fr: '13 • Configurer Microsoft Edge', en: '13 • Configure Microsoft Edge' },
    duration: '12:10',
    description: {
      fr: 'Mise en place de EdgeDriver pour le moteur Chromium de Microsoft Edge. Optimisation des options Chromium partagées et exécution cross-browser.',
      en: 'Setting up EdgeDriver for the Chromium engine of Microsoft Edge. Tuning the shared Chromium options and running cross-browser.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: 'wDWFqiZyu3A',
    num: '14',
    title: 'Framework de tests automatisés #14 — Utiliser les tags en Cucumber',
    shortTitle: { fr: '14 • Utiliser les tags en Cucumber', en: '14 • Use tags in Cucumber' },
    duration: '14:50',
    description: {
      fr: 'Organisation et filtrage des campagnes de test avec les tags Cucumber (@smoke, @regression, @sprint). Exécution ciblée de sous-ensembles de tests en pipeline CI/CD.',
      en: 'Organizing and filtering test campaigns with Cucumber tags (@smoke, @regression, @sprint). Running targeted subsets of tests in a CI/CD pipeline.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: '-BvyPWkN0dY',
    num: '15',
    title: 'Framework de tests automatisés #15 — A vous de pratiquer',
    shortTitle: {
      fr: '15 • A vous de pratiquer (Exercice)',
      en: '15 • Your turn to practice (Exercise)',
    },
    duration: '15:30',
    description: {
      fr: "Mise en pratique guidée sur un cas réel d'application e-commerce : identification des scénarios, modélisation des pages objects et écriture autonome des tests automatisés.",
      en: 'Guided practice on a real e-commerce application: identifying scenarios, modeling page objects and writing the automated tests on your own.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
  {
    id: '2yDvgeW8ZxE',
    num: '16',
    title: 'Framework de tests automatisés #16 — Intégrer RestAssured',
    shortTitle: {
      fr: '16 • Intégrer RestAssured (Tests API)',
      en: '16 • Integrate RestAssured (API Tests)',
    },
    duration: '20:45',
    description: {
      fr: "Extension du framework aux tests d'API REST avec la librairie Java RestAssured : validation des codes HTTP de retour, parsing des payloads JSON et scénarios combinés UI + API.",
      en: 'Extending the framework to REST API tests with the Java RestAssured library: checking HTTP status codes, parsing JSON payloads and combined UI + API scenarios.',
    },
    github: 'https://github.com/anassasrir/selenium-framework',
  },
] as const satisfies readonly Video[];

export const formationsSearch = {
  playlist: {
    title: {
      fr: 'Playlist YouTube — Formation SDET & BDD',
      en: 'YouTube playlist — SDET & BDD course',
    },
    subtitle: {
      fr: 'Série complète de vidéos gratuites : Cucumber, Gherkin & Selenium',
      en: 'A complete series of free videos (in French): Cucumber, Gherkin & Selenium',
    },
    icon: '▶️',
    content: {
      fr: "Cours vidéo complet et gratuit pas-à-pas pour maîtriser l'architecture de tests automatisés basée sur le comportement (BDD) avec Cucumber, Gherkin et Selenium. Mentoring, formation publique gratuite, playlist YouTube.",
      en: 'A complete, free, step-by-step video course to master behavior-driven (BDD) test automation architecture with Cucumber, Gherkin and Selenium. Mentoring, free public course, YouTube playlist.',
    },
    keywords: [
      'course',
      'tutorial',
      'learn',
      'youtube',
      'chaine youtube',
      'video youtube',
      'playlist youtube',
      'formation youtube',
      'cours youtube',
      'video',
      'videos',
      'cours',
      'tuto',
      'tutos',
      'tutoriel',
      'masterclass',
      'bdd',
      'behavior driven development',
      'cucumber',
      'gherkin',
      'selenium',
      'selenium webdriver',
      'cours gratuit',
      'formation gratuite',
      'free course',
      'open source',
      'mentoring',
      'chaine',
    ],
  },
  modules: {
    title: {
      fr: 'Programme Détaillé du Cours BDD & Selenium',
      en: 'Detailed BDD & Selenium course syllabus',
    },
    subtitle: {
      fr: '5 modules pas-à-pas : Philosophie, Gherkin, POM, Glue Code & Reporting',
      en: '5 step-by-step modules: Philosophy, Gherkin, POM, Glue Code & Reporting',
    },
    icon: '📚',
    content: {
      fr: "Module 01 : Principes du Behavior-Driven Development (BDD), rituel des 3 Amigos. Module 02 : Syntaxe Gherkin & Rédaction de Scénarios Given When Then, Scenario Outline, Examples. Module 03 : Architecture Page Object Model (POM), découplage strict. Module 04 : Step Definitions & Liaisons Selenium, Explicit Waits, synchronisation dynamique. Module 05 : Rapports d'Exécution & Bonnes Pratiques, Cucumber HTML Reports, captures d'écrans.",
      en: 'Module 01: Behavior-Driven Development (BDD) principles, the 3 Amigos ritual. Module 02: Gherkin syntax & writing Given When Then scenarios, Scenario Outline, Examples. Module 03: Page Object Model (POM) architecture, strict decoupling. Module 04: Step Definitions & Selenium bindings, Explicit Waits, dynamic synchronization. Module 05: Run reports & best practices, Cucumber HTML Reports, screenshots.',
    },
    keywords: [
      'program',
      'curriculum',
      'programme',
      'syllabus',
      'modules',
      'cours',
      '3 amigos',
      'given',
      'when',
      'then',
      'scenario',
      'scenario outline',
      'pom',
      'page object model',
      'step definitions',
      'explicit waits',
      'assertions',
      'reporting',
      'cucumber html reports',
    ],
  },
} as const satisfies Record<string, LocalizedSearchText>;

/**
 * Total length of the playlist, rounded down to the minute:
 * "3h55" (compact) or "3h 55m" (spaced, as on the course card)
 */
export function playlistTotal(
  videos: readonly Pick<Video, 'duration'>[] = playlist,
  style: 'compact' | 'spaced' = 'compact',
): string {
  const seconds = videos.reduce((sum, { duration }) => {
    const [min, sec] = duration.split(':').map(Number);
    return sum + min * 60 + sec;
  }, 0);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return style === 'spaced' ? `${hours}h ${rest}m` : `${hours}h${rest}`;
}

/** Id of the course in the URL: /formations#framework-tests-automatises&v=3 */
export const courseId = 'framework-tests-automatises';

export interface Course {
  title: Localized;
  subtitle: Localized;
  description: Localized;
  tags: readonly string[];
  status: { tone: 'available' | 'upcoming'; icon: string; label: Localized };
  preview:
    | { kind: 'playlist' }
    | { kind: 'logo'; image: string; alt: string; duration: Localized; tone: 'slate' | 'indigo' };
  action:
    | { kind: 'open-course' }
    | { kind: 'link'; label: Localized; url: string }
    | { kind: 'soon'; label: Localized };
}

/** Courses of the catalogue; the first one is the playlist above, the others are planned */
export const courses = [
  {
    title: { fr: 'Framework de tests automatisés', en: 'Automated test framework' },
    subtitle: {
      fr: 'Selenium WebDriver Java & Cucumber BDD',
      en: 'Selenium WebDriver Java & Cucumber BDD',
    },
    description: {
      fr: "Conception d'un framework d'automatisation industriel de A à Z : principes BDD & 3 Amigos, syntaxe Gherkin, architecture Page Object Model (POM), synchronisation explicite, multi-navigateurs et tests API RestAssured.",
      en: 'Building an industrial-grade automation framework from A to Z: BDD principles & 3 Amigos, Gherkin syntax, Page Object Model (POM) architecture, explicit synchronization, multiple browsers and RestAssured API tests.',
    },
    tags: [
      'Java',
      'Selenium',
      'Cucumber BDD',
      'Gherkin',
      'Page Object Model',
      'RestAssured',
      'Maven',
      'CI/CD',
    ],
    status: {
      tone: 'available',
      icon: '●',
      label: { fr: 'Formation Complète', en: 'Full Course' },
    },
    preview: { kind: 'playlist' },
    action: { kind: 'open-course' },
  },
  {
    title: {
      fr: 'Enterprise Cypress E2E & API Framework',
      en: 'Enterprise Cypress E2E & API Framework',
    },
    subtitle: {
      fr: 'Automatisation moderne Web & API sous pipeline CI/CD',
      en: 'Modern Web & API automation in a CI/CD pipeline',
    },
    description: {
      fr: "Architecture d'automatisation haute vélocité pour applications React/Next.js : validation d'APIs REST, mocking réseau, pattern App Actions, exécution parallèle et reporting Allure sous GitHub Actions.",
      en: 'High-velocity automation architecture for React/Next.js applications: REST API validation, network mocking, the App Actions pattern, parallel runs and Allure reporting on GitHub Actions.',
    },
    tags: ['Cypress', 'TypeScript', 'API REST', 'GitHub Actions', 'Allure'],
    status: {
      tone: 'upcoming',
      icon: '⏳',
      label: { fr: 'En production • Q1 2027', en: 'In production • Q1 2027' },
    },
    preview: {
      kind: 'logo',
      image: '/icons/cypress.svg',
      alt: 'Cypress Logo',
      duration: { fr: '5 Modules • ~1h 30m', en: '5 Modules • ~1h 30m' },
      tone: 'slate',
    },
    action: {
      kind: 'link',
      label: { fr: 'Explorer le projet GitHub', en: 'Explore the GitHub project' },
      url: 'https://github.com/anassasrir/cypress-tests',
    },
  },
  {
    title: {
      fr: 'Playwright Architecture & Multi-Browser',
      en: 'Playwright Architecture & Multi-Browser',
    },
    subtitle: {
      fr: 'Tests résilients, auto-waiting et traçabilité avancée',
      en: 'Resilient tests, auto-waiting and advanced tracing',
    },
    description: {
      fr: "Maîtriser Playwright pour l'ingénierie QA moderne : parallélisation native multi-workers, émulation mobile (iOS / Android), tests visuels de non-régression et débogage via le Trace Viewer.",
      en: 'Mastering Playwright for modern QA engineering: native multi-worker parallelism, mobile emulation (iOS / Android), visual regression tests and debugging with the Trace Viewer.',
    },
    tags: ['Playwright', 'TypeScript', 'Multi-Browser', 'Trace Viewer', 'Mobile Emulation'],
    status: {
      tone: 'upcoming',
      icon: '💡',
      label: { fr: 'Prochainement • 2027', en: 'Coming • 2027' },
    },
    preview: {
      kind: 'logo',
      image: '/icons/playwright.svg',
      alt: 'Playwright Logo',
      duration: { fr: '4 Modules • ~1h 15m', en: '4 Modules • ~1h 15m' },
      tone: 'indigo',
    },
    action: { kind: 'soon', label: { fr: 'Bientôt disponible', en: 'Coming soon' } },
  },
] as const satisfies readonly Course[];

/** Syllabus of the course; `backticks` mark a Gherkin keyword */
export const syllabus = [
  {
    title: {
      fr: 'Principes du Behavior-Driven Development (BDD)',
      en: 'Behavior-Driven Development (BDD) principles',
    },
    description: {
      fr: "Comprendre la philosophie BDD, les 3 Amigos (Product, Dev, QA) et comment la clarté des spécifications évite les anomalies dès l'origine.",
      en: 'Understand the BDD philosophy, the 3 Amigos (Product, Dev, QA) and how clear specifications prevent defects from the start.',
    },
  },
  {
    title: {
      fr: 'Syntaxe Gherkin & Rédaction de Scénarios',
      en: 'Gherkin Syntax & Writing Scenarios',
    },
    description: {
      fr: 'Maîtriser les mots-clés `Given`, `When`, `Then`, `Scenario Outline` et tables de données (Examples) compréhensibles par tous.',
      en: 'Master the `Given`, `When`, `Then`, `Scenario Outline` keywords and data tables (Examples) that everyone can read.',
    },
  },
  {
    title: {
      fr: 'Architecture Page Object Model (POM)',
      en: 'Page Object Model (POM) Architecture',
    },
    description: {
      fr: 'Structuration modulaire et découplage strict entre les sélecteurs graphiques, les actions utilisateurs et les assertions de test.',
      en: 'Modular structure and strict decoupling between UI selectors, user actions and test assertions.',
    },
  },
  {
    title: {
      fr: 'Step Definitions & Liaisons Selenium',
      en: 'Step Definitions & Selenium Bindings',
    },
    description: {
      fr: "Implémentation propre du code d'automatisation, synchronisation dynamique (Explicit Waits) et gestion des états de session.",
      en: 'Clean automation code, dynamic synchronization (Explicit Waits) and session state management.',
    },
  },
  {
    title: {
      fr: "Rapports d'Exécution & Bonnes Pratiques CI/CD",
      en: 'Run Reports & CI/CD Best Practices',
    },
    description: {
      fr: "Génération de rapports visuels détaillés (Cucumber HTML Reports), capture d'écrans automatique sur échec et exécution en pipeline CI.",
      en: 'Detailed visual reports (Cucumber HTML Reports), automatic screenshots on failure and runs in a CI pipeline.',
    },
  },
] as const satisfies readonly { title: Localized; description: Localized }[];
