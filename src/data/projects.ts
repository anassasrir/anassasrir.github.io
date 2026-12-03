import type { SearchText } from './types';

export type ProjectKind = 'qa' | 'dev' | 'video';

/** Card shown on /projects */
export interface ProjectCard {
  title: string;
  /** Emoji shown in the icon box */
  icon: string;
  badge: {
    label: string;
    /** Colour of the badge; the default is the accent colour */
    tone?: 'live' | 'video' | 'case-study';
  };
  description: string;
  tags: readonly string[];
}

export interface Project {
  id: string;
  kind: ProjectKind;
  /** External link, or a page of the site */
  url: string;
  /** Highlighted card, across the whole row */
  featured?: boolean;
  card: ProjectCard;
  /** Call to action shown in search results */
  action?: string;
  /** Entry of the ⌘K palette; pages of the site have their own entry */
  search?: SearchText;
}

/** Sections of /projects, in display order */
export const projectCategories = [
  { kind: 'qa', icon: '🧪', title: 'Architecture QA & Frameworks', filter: 'QA & Outils' },
  { kind: 'dev', icon: '💻', title: 'Développement & Applications Web', filter: 'Dev & Apps' },
  { kind: 'video', icon: '🎥', title: 'Vidéos & Formations', filter: 'Vidéo & Tuto' },
] as const satisfies readonly { kind: ProjectKind; icon: string; title: string; filter: string }[];

export const projects = [
  {
    "id": "tms",
    "kind": "qa",
    "url": "/tms-case-study",
    "featured": true,
    "card": {
      "title": "Plateforme TMS & Cockpit Qualité E2E",
      "icon": "🚀",
      "badge": {
        "label": "Case Study & 8 Vidéos",
        "tone": "case-study"
      },
      "description": "Conception et déploiement d'une plateforme de Test Management System unifiée : Playwright-BDD, Living Documentation en français, régression visuelle A/B (Vue 2 vers Vue 3 Tailwind 4) et pilotage DORA.",
      "tags": [
        "Playwright-BDD",
        "Gherkin (#fr)",
        "Visual Testing A/B",
        "DORA Metrics",
        "8 Showcases Vidéo"
      ]
    }
  },
  {
    "id": "cypress",
    "kind": "qa",
    "url": "https://github.com/anassasrir/cypress-tests",
    "action": "GitHub ↗",
    "card": {
      "title": "Enterprise Cypress E2E & API",
      "icon": "⚡",
      "badge": {
        "label": "Open Source"
      },
      "description": "Framework d'automatisation UI & API complet, pensé pour les pipelines CI/CD haute vélocité avec exécution en pull request.",
      "tags": [
        "Cypress",
        "JavaScript / TS",
        "API Testing",
        "CI/CD Validation"
      ]
    },
    "search": {
      "title": "Enterprise Cypress E2E & API Framework",
      "subtitle": "Solution complète d'automatisation UI/API en pipeline CI/CD",
      "icon": "⚡",
      "content": "Framework d'automatisation UI & API complet, pensé pour les pipelines CI/CD haute vélocité avec exécution en pull request. Cypress, JavaScript, TypeScript, API Testing, CI/CD Validation, Behavior Testing, open-source.",
      "keywords": [
        "cypress",
        "cypress framework",
        "cypress tests",
        "tests e2e",
        "end-to-end",
        "api testing",
        "tests api",
        "javascript",
        "typescript",
        "ts",
        "js",
        "ci/cd",
        "continuous integration",
        "github actions",
        "pr validation",
        "validation continue",
        "open source",
        "open-source",
        "automatisation web",
        "ui testing",
        "rest api"
      ]
    }
  },
  {
    "id": "selenium",
    "kind": "qa",
    "url": "https://github.com/anassasrir/selenium-framework",
    "action": "GitHub ↗",
    "card": {
      "title": "Selenium WebDriver & C# Architecture",
      "icon": "🎯",
      "badge": {
        "label": "Framework"
      },
      "description": "Architecture Page Object Model (POM) hautement structurée sous l'écosystème .NET pour des tests d'entreprise fiables et maintenables.",
      "tags": [
        "C# / .NET",
        "Selenium WebDriver",
        "xUnit / MSTest",
        "POM Pattern"
      ]
    },
    "search": {
      "title": "Selenium WebDriver & C# Architecture",
      "subtitle": "Architecture Page Object Model (POM) enterprise sous .NET",
      "icon": "🎯",
      "content": "Architecture Page Object Model (POM) hautement structurée sous l'écosystème .NET pour des tests d'entreprise fiables et maintenables. C# .NET, Selenium WebDriver, xUnit, MSTest, POM Pattern, Open-Source.",
      "keywords": [
        "selenium",
        "selenium webdriver",
        "c#",
        ".net",
        "dotnet",
        "csharp",
        "pom",
        "page object model",
        "xunit",
        "mstest",
        "nunit",
        "architecture de test",
        "enterprise testing",
        "scalable",
        "open source",
        "webdriver",
        "framework c#",
        "framework dotnet",
        "automatisation e2e",
        "pattern pom"
      ]
    }
  },
  {
    "id": "gemat",
    "kind": "qa",
    "url": "https://github.com/anassasrir/GEMAT",
    "action": "GitHub ↗",
    "card": {
      "title": "GEMAT — Generic QA Automation Engine",
      "icon": "🔧",
      "badge": {
        "label": "Tool"
      },
      "description": "Outil et utilitaire dédié à l'automatisation des tâches répétitives : génération de données de test, health checks d'environnements et nettoyage BDD/API.",
      "tags": [
        "Data Management",
        "API & DB Integration",
        "Shell / PowerShell"
      ]
    },
    "search": {
      "title": "GEMAT — Generic QA Automation Engine",
      "subtitle": "Outil QA : données de test, health checks d'environnements et API/BDD",
      "icon": "🔧",
      "content": "Outil et utilitaire dédié à l'automatisation des tâches répétitives : génération de données de test, health checks d'environnements et nettoyage BDD/API. Test Data Management, API & DB Integration, Shell, PowerShell, Bash, Efficiency.",
      "keywords": [
        "gemat",
        "generic engine",
        "mobile engine",
        "test data",
        "donnees de test",
        "jeux de donnees",
        "data management",
        "health checks",
        "sante environnement",
        "nettoyage base de donnees",
        "database cleanup",
        "api cleanup",
        "shell",
        "bash",
        "powershell",
        "utilitaire qa",
        "outil qa",
        "tool",
        "automatisation repetitives",
        "db",
        "sql",
        "gain de temps"
      ]
    }
  },
  {
    "id": "appium",
    "kind": "qa",
    "url": "https://github.com/anassasrir/Appium",
    "action": "GitHub ↗",
    "card": {
      "title": "Cross-Platform Mobile Testing (Appium)",
      "icon": "📱",
      "badge": {
        "label": "Mobile QA"
      },
      "description": "Framework modulaire pour applications mobiles natives, hybrides et web pour iOS et Android basé sur le protocole unifié WebDriver.",
      "tags": [
        "Appium",
        "iOS & Android",
        "WebDriver Protocol"
      ]
    },
    "search": {
      "title": "Cross-Platform Mobile Testing (Appium)",
      "subtitle": "Framework de test mobile unifié pour applications iOS et Android",
      "icon": "📱",
      "content": "Framework modulaire pour applications mobiles natives, hybrides et web pour iOS et Android basé sur le protocole unifié WebDriver. Appium, Mobile Testing, iOS, Android, Cross-Platform, WebDriver Protocol.",
      "keywords": [
        "appium",
        "mobile",
        "tests mobiles",
        "mobile testing",
        "ios",
        "android",
        "iphone",
        "smartphone",
        "tablette",
        "cross-platform",
        "multiplateforme",
        "native app",
        "hybrid app",
        "webdriver protocol",
        "w3c",
        "mobile qa",
        "automatisation mobile",
        "apk",
        "ipa"
      ]
    }
  },
  {
    "id": "jolipas",
    "kind": "dev",
    "url": "https://jolipas-app.pages.dev/",
    "action": "Live App ↗",
    "card": {
      "title": "Jolipas — Jeu Éducatif Interactif",
      "icon": "🎨",
      "badge": {
        "label": "● En ligne",
        "tone": "live"
      },
      "description": "Application web progressive (PWA) conçue pour l'éveil et l'apprentissage ludique des enfants : univers visuel captivant, animations fluides et réactivité tactile.",
      "tags": [
        "PWA / Web App",
        "EdTech",
        "Interactive",
        "Cloudflare Pages"
      ]
    },
    "search": {
      "title": "Jolipas — Jeu Éducatif Interactif",
      "subtitle": "PWA moderne pour l'éveil et l'apprentissage ludique des enfants",
      "icon": "🎨",
      "content": "Application web progressive (PWA) conçue pour l'éveil et l'apprentissage ludique des enfants : univers visuel captivant, animations fluides et réactivité tactile. PWA, Web App, EdTech, Interactive, Cloudflare Pages, apprentissage des couleurs, formes, motricité.",
      "keywords": [
        "jolipas",
        "jolipas-app",
        "jolipas app",
        "jeu",
        "jeux",
        "game",
        "jeu educatif",
        "jeu enfant",
        "enfants",
        "kids",
        "tout-petits",
        "apprentissage",
        "eveil",
        "pedagogie",
        "pwa",
        "progressive web app",
        "web app",
        "application web",
        "edtech",
        "vue",
        "vite",
        "cloudflare",
        "cloudflare pages",
        "tactile",
        "mobile",
        "couleurs",
        "formes",
        "ludique",
        "developpement frontend",
        "en ligne"
      ]
    }
  },
  {
    "id": "equier",
    "kind": "dev",
    "url": "https://equier-momes.fr",
    "action": "Site Web ↗",
    "card": {
      "title": "Les Équier'Mômes — Plateforme Associative",
      "icon": "🏫",
      "badge": {
        "label": "● En ligne",
        "tone": "live"
      },
      "description": "Portail complet pour l'association de parents d'élèves : inscriptions en temps réel aux événements, planification des créneaux bénévoles et espace élus sécurisé.",
      "tags": [
        "Next.js",
        "TypeScript",
        "PostgreSQL Neon",
        "Resend API"
      ]
    },
    "search": {
      "title": "Les Équier'Mômes — Portail Associatif Scolaire",
      "subtitle": "Next.js, TypeScript, PostgreSQL Neon, Vercel & Resend",
      "icon": "🏫",
      "content": "Portail complet pour l'association de parents d'élèves de Bétheny : inscriptions en temps réel aux événements scolaires, kermesse, fête de l'école, planification des créneaux bénévoles par stand (buvette, pêche aux canards, chamboule-tout), espace élus sécurisé par code d'accès, export Excel .xlsx, confirmation e-mail via Resend, base de données serverless Neon PostgreSQL.",
      "keywords": [
        "equier momes",
        "equiermomes",
        "les equier'momes",
        "les equiermomes",
        "equier",
        "momes",
        "association",
        "parents d'eleves",
        "fcpe",
        "betheny",
        "ecole",
        "groupe scolaire",
        "benevoles",
        "evenements",
        "kermesse",
        "stands",
        "buvette",
        "planning",
        "inscriptions",
        "espace elus",
        "tableau de bord",
        "nextjs",
        "next.js",
        "react",
        "typescript",
        "tailwind",
        "postgres",
        "postgresql",
        "neon",
        "resend",
        "ovh",
        "vercel",
        "developpement fullstack",
        "en ligne",
        "excel"
      ]
    }
  },
  {
    "id": "formation-sdet",
    "kind": "video",
    "url": "/formations",
    "card": {
      "title": "Formation SDET & BDD (Cucumber / Selenium)",
      "icon": "🎬",
      "badge": {
        "label": "● Espace Dédié & Vidéos",
        "tone": "video"
      },
      "description": "Espace de formation complet avec lecteur vidéo YouTube intégré, programme modulaire étape par étape et bonnes pratiques BDD.",
      "tags": [
        "Lecteur Vidéo Intégré",
        "BDD / Gherkin",
        "Selenium WebDriver",
        "100% Gratuit"
      ]
    }
  }
] as const satisfies readonly Project[];
