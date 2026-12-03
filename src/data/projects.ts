import type { SearchText } from './types';

export interface Project {
  id: string;
  kind: 'qa' | 'dev';
  url: string;
  /** Call to action shown in search results */
  action: string;
  search: SearchText;
}

export const projects = [
  {
    "id": "cypress",
    "kind": "qa",
    "url": "https://github.com/anassasrir/cypress-tests",
    "action": "GitHub ↗",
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
  }
] as const satisfies readonly Project[];
