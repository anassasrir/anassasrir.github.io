import type { SearchText } from './types';

export interface Video {
  /** YouTube video id */
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  /** mm:ss */
  duration: string;
  description: string;
  github: string;
}

export const playlistUrl = "https://youtube.com/playlist?list=PL4BtVtsdnzadpYqpzXNrArRKXiG1MI6nH&si=esxQyFSGFNbqq2zQ";

/** "Framework de tests automatisés" course, in playlist order */
export const playlist = [
  {
    "id": "BrR5-HWPjwE",
    "num": "01",
    "title": "Framework de tests automatisés #1 — Préparer son environnement",
    "shortTitle": "01 • Préparer son environnement",
    "duration": "14:28",
    "description": "Introduction aux prérequis et installation de l'outillage : Java JDK, Maven, environnement de développement (IDE) et plugins indispensables pour Cucumber et Selenium.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "PVvn2u_ZgcA",
    "num": "02",
    "title": "Framework de tests automatisés #2 — Créer son projet",
    "shortTitle": "02 • Créer son projet Maven",
    "duration": "11:50",
    "description": "Initialisation propre d'un projet Maven standardisé, structuration des dossiers de test (src/test/java, src/test/resources) et ajout des dépendances Selenium et Cucumber dans le pom.xml.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "b3edlIf7oNQ",
    "num": "03",
    "title": "Framework de tests automatisés #3 — Ecrire son premier test Cucumber",
    "shortTitle": "03 • Ecrire son premier test Cucumber",
    "duration": "15:10",
    "description": "Rédaction d'un fichier de spécification .feature en syntaxe Gherkin avec les mots-clés Given, When, Then et création du Test Runner JUnit pour piloter l'exécution.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "udwhtM5A714",
    "num": "04",
    "title": "Framework de tests automatisés #4 — Lancer son premier test",
    "shortTitle": "04 • Lancer son premier test",
    "duration": "09:45",
    "description": "Exécution initiale du runner Cucumber, détection des snippets de code manquants et compréhension du cycle de liaison entre scénarios Gherkin et code Java.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "YGhasXVpXRU",
    "num": "05",
    "title": "Framework de tests automatisés #5 — Implémenter ses premiers steps",
    "shortTitle": "05 • Implémenter ses premiers steps",
    "duration": "16:20",
    "description": "Création et implémentation des méthodes de Step Definitions. Automatisation des premières interactions avec le navigateur via Selenium WebDriver et assertions fonctionnelles.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "x0BA26OivVY",
    "num": "06",
    "title": "Framework de tests automatisés #6 — Mettre en place l'architecture du Framework",
    "shortTitle": "06 • Mettre en place l'architecture",
    "duration": "18:30",
    "description": "Conception d'une architecture modulaire, maintenable et scalable. Découpage en packages techniques (utils, pages, stepdefs, runners) et séparation des responsabilités.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "PkBuQQyC9SI",
    "num": "07",
    "title": "Framework de tests automatisés #7 — Hooks: Initier et détruire le test",
    "shortTitle": "07 • Hooks : Initier et détruire le test",
    "duration": "13:40",
    "description": "Utilisation des Hooks Cucumber (@Before et @After) pour instancier proprement le WebDriver avant chaque scénario et fermer la session (driver.quit()) après exécution.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "KbSLJizZOQo",
    "num": "08",
    "title": "Framework de tests automatisés #8 — Appliquer le Page Object Model",
    "shortTitle": "08 • Appliquer le Page Object Model (POM)",
    "duration": "21:15",
    "description": "Mise en œuvre approfondie du design pattern Page Object Model (POM). Encapsulation des localisateurs d'éléments web et exposition de méthodes métiers orientées utilisateur.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "W3D7r5bNR4U",
    "num": "09",
    "title": "Framework de tests automatisés #9 — Externaliser la gestion des navigateurs",
    "shortTitle": "09 • Gestion dynamique des navigateurs",
    "duration": "17:05",
    "description": "Conception d'un DriverManager / Factory pour sélectionner dynamiquement le navigateur cible via un fichier de configuration externe (config.properties) ou paramètre Maven.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "PBC_KXBhfb4",
    "num": "10",
    "title": "Framework de tests automatisés #10 — Configurer Chrome",
    "shortTitle": "10 • Configurer Chrome Driver",
    "duration": "12:35",
    "description": "Configuration avancée de Google Chrome avec ChromeDriver, options personnalisées (ChromeOptions), gestion des arguments headless, résolution d'écrans et sécurité.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "kKt6f-V8Tn0",
    "num": "11",
    "title": "Framework de tests automatisés #11 — Configurer Internet Explorer",
    "shortTitle": "11 • Configurer Internet Explorer",
    "duration": "10:15",
    "description": "Gestion des spécificités héritées avec IEDriverServer, configuration des zones de sécurité protégées et gestion des capacités spécifiques sous Windows.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "TaEaRDezm-k",
    "num": "12",
    "title": "Framework de tests automatisés #12 — Configurer Firefox Driver",
    "shortTitle": "12 • Configurer Firefox (GeckoDriver)",
    "duration": "11:40",
    "description": "Intégration et configuration de Mozilla Firefox avec GeckoDriver, profils personnalisés, gestion des certificats SSL et exécution multi-navigateur transparente.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "9Y7MxDZ-00U",
    "num": "13",
    "title": "Framework de tests automatisés #13 — Configurer Microsoft Edge",
    "shortTitle": "13 • Configurer Microsoft Edge",
    "duration": "12:10",
    "description": "Mise en place de EdgeDriver pour le moteur Chromium de Microsoft Edge. Optimisation des options Chromium partagées et exécution cross-browser.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "wDWFqiZyu3A",
    "num": "14",
    "title": "Framework de tests automatisés #14 — Utiliser les tags en Cucumber",
    "shortTitle": "14 • Utiliser les tags en Cucumber",
    "duration": "14:50",
    "description": "Organisation et filtrage des campagnes de test avec les tags Cucumber (@smoke, @regression, @sprint). Exécution ciblée de sous-ensembles de tests en pipeline CI/CD.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "-BvyPWkN0dY",
    "num": "15",
    "title": "Framework de tests automatisés #15 — A vous de pratiquer",
    "shortTitle": "15 • A vous de pratiquer (Exercice)",
    "duration": "15:30",
    "description": "Mise en pratique guidée sur un cas réel d'application e-commerce : identification des scénarios, modélisation des pages objects et écriture autonome des tests automatisés.",
    "github": "https://github.com/anassasrir/selenium-framework"
  },
  {
    "id": "2yDvgeW8ZxE",
    "num": "16",
    "title": "Framework de tests automatisés #16 — Intégrer RestAssured",
    "shortTitle": "16 • Intégrer RestAssured (Tests API)",
    "duration": "20:45",
    "description": "Extension du framework aux tests d'API REST avec la librairie Java RestAssured : validation des codes HTTP de retour, parsing des payloads JSON et scénarios combinés UI + API.",
    "github": "https://github.com/anassasrir/selenium-framework"
  }
] as const satisfies readonly Video[];

export const formationsSearch = {
  playlist: {
  "title": "Playlist YouTube — Formation SDET & BDD",
  "subtitle": "Série complète de vidéos gratuites : Cucumber, Gherkin & Selenium",
  "icon": "▶️",
  "content": "Cours vidéo complet et gratuit pas-à-pas pour maîtriser l'architecture de tests automatisés basée sur le comportement (BDD) avec Cucumber, Gherkin et Selenium. Mentoring, formation publique gratuite, playlist YouTube.",
  "keywords": [
    "youtube",
    "chaine youtube",
    "video youtube",
    "playlist youtube",
    "formation youtube",
    "cours youtube",
    "video",
    "videos",
    "cours",
    "tuto",
    "tutos",
    "tutoriel",
    "masterclass",
    "bdd",
    "behavior driven development",
    "cucumber",
    "gherkin",
    "selenium",
    "selenium webdriver",
    "cours gratuit",
    "formation gratuite",
    "free course",
    "open source",
    "mentoring",
    "chaine"
  ]
},
  modules: {
  "title": "Programme Détaillé du Cours BDD & Selenium",
  "subtitle": "5 modules pas-à-pas : Philosophie, Gherkin, POM, Glue Code & Reporting",
  "icon": "📚",
  "content": "Module 01 : Principes du Behavior-Driven Development (BDD), rituel des 3 Amigos. Module 02 : Syntaxe Gherkin & Rédaction de Scénarios Given When Then, Scenario Outline, Examples. Module 03 : Architecture Page Object Model (POM), découplage strict. Module 04 : Step Definitions & Liaisons Selenium, Explicit Waits, synchronisation dynamique. Module 05 : Rapports d'Exécution & Bonnes Pratiques, Cucumber HTML Reports, captures d'écrans.",
  "keywords": [
    "programme",
    "syllabus",
    "modules",
    "cours",
    "3 amigos",
    "given",
    "when",
    "then",
    "scenario",
    "scenario outline",
    "pom",
    "page object model",
    "step definitions",
    "explicit waits",
    "assertions",
    "reporting",
    "cucumber html reports"
  ]
},
} as const satisfies Record<string, SearchText>;

/** Total length of the playlist, rounded down to the minute, e.g. "3h55" */
export function playlistTotal(videos: readonly Pick<Video, 'duration'>[] = playlist): string {
  const seconds = videos.reduce((sum, { duration }) => {
    const [min, sec] = duration.split(':').map(Number);
    return sum + min * 60 + sec;
  }, 0);
  const minutes = Math.floor(seconds / 60);
  return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, '0')}`;
}
