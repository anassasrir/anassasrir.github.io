import type { Localized } from '../i18n';
import type { ExperienceId } from './experiences';

export interface StackUse {
  /** Job this use comes from, when it is one of the experiences */
  experience?: ExperienceId;
  /** Text shown on the card */
  label: Localized;
  metric: Localized;
}

export interface Stack {
  id: string;
  name: string;
  icon: string;
  category: Localized;
  timing: Localized;
  role: Localized;
  experiences: readonly StackUse[];
  link: string;
}

/** Technologies of the Catch My Stack game */
export const stacks = [
  {
    id: 'cypress',
    name: 'Cypress',
    icon: '/icons/cypress.svg',
    category: { fr: 'AUTOMATION E2E', en: 'AUTOMATION E2E' },
    timing: { fr: '4+ ans • Production', en: '4+ years • Production' },
    role: {
      fr: 'Architecture E2E TypeScript & validation des Pull Requests',
      en: 'TypeScript E2E architecture & Pull Request validation',
    },
    experiences: [
      {
        experience: 'kodehyve',
        label: { fr: 'Kodehyve (2023 – 2026)', en: 'Kodehyve (2023 – 2026)' },
        metric: {
          fr: 'Processus PR Shift-Left & retour sous 5 min (-90% temps)',
          en: 'Shift-Left PR process & feedback within 5 min (-90% time)',
        },
      },
      {
        experience: 'raja',
        label: { fr: 'Raja (2021 – 2023)', en: 'Raja (2021 – 2023)' },
        metric: {
          fr: "Tunnels d'achat & parcours de paiement critiques",
          en: 'Critical checkout flows & payment journeys',
        },
      },
    ],
    link: '/about#kodehyve',
  },
  {
    id: 'playwright',
    name: 'Playwright',
    icon: '/icons/playwright.svg',
    category: { fr: 'AUTOMATION E2E', en: 'AUTOMATION E2E' },
    timing: { fr: 'Production FinTech', en: 'Production FinTech' },
    role: {
      fr: 'Architecture Playwright-BDD, Living Documentation & Cockpit Qualité TMS',
      en: 'Playwright-BDD architecture, Living Documentation & TMS quality cockpit',
    },
    experiences: [
      {
        experience: 'anatec',
        label: { fr: 'Anatec / WeSave (Depuis 2026)', en: 'Anatec / WeSave (Since 2026)' },
        metric: {
          fr: 'Architecture 100% Playwright-BDD, TMS & 151+ scénarios',
          en: '100% Playwright-BDD architecture, TMS & 151+ scenarios',
        },
      },
      {
        label: { fr: 'Projets Perso & R&D', en: 'Side Projects & R&D' },
        metric: {
          fr: 'Suites de tests résilientes, traces interactives & isolation',
          en: 'Resilient test suites, interactive traces & isolation',
        },
      },
    ],
    link: '/about#anatec',
  },
  {
    id: 'selenium',
    name: 'Selenium WebDriver',
    icon: '/icons/selenium.svg',
    category: { fr: 'ENTERPRISE QA', en: 'ENTERPRISE QA' },
    timing: { fr: '6+ ans • Standard', en: '6+ years • Standard' },
    role: {
      fr: "Frameworks Page Object Model d'entreprise (C# & Java) et Grid",
      en: 'Enterprise Page Object Model frameworks (C# & Java) and Grid',
    },
    experiences: [
      {
        experience: 'enablon',
        label: { fr: 'Enablon (2018 – 2021)', en: 'Enablon (2018 – 2021)' },
        metric: {
          fr: 'Harmonisation multi-squads en Selenium C# .NET',
          en: 'Multi-squad harmonization with Selenium C# .NET',
        },
      },
      {
        experience: 'capgemini',
        label: { fr: 'Capgemini (2016 – 2018)', en: 'Capgemini (2016 – 2018)' },
        metric: {
          fr: 'Migration réussie HP UFT vers Selenium open-source',
          en: 'Successful migration from HP UFT to open-source Selenium',
        },
      },
      {
        label: { fr: 'YouTube', en: 'YouTube' },
        metric: {
          fr: "Auteur d'une formation vidéo complète de A à Z",
          en: 'Author of a complete video course from A to Z',
        },
      },
    ],
    link: '/formations',
  },
  {
    id: 'typescript',
    name: 'TypeScript / JS',
    icon: '/icons/typescript.svg',
    category: { fr: 'LANGAGES & DEV', en: 'LANGUAGES & DEV' },
    timing: { fr: 'Quotidien', en: 'Daily' },
    role: {
      fr: 'Typage strict, architecture logicielle des frameworks et web apps',
      en: 'Strict typing, software architecture of frameworks and web apps',
    },
    experiences: [
      {
        experience: 'kodehyve',
        label: { fr: 'Kodehyve', en: 'Kodehyve' },
        metric: {
          fr: 'Socle robuste Cypress + TypeScript pour toute la squad',
          en: 'Robust Cypress + TypeScript foundation for the whole squad',
        },
      },
      {
        label: { fr: 'Projets Web', en: 'Web Projects' },
        metric: {
          fr: "Développement d'applications complètes (Next.js, PWA)",
          en: 'Full application development (Next.js, PWA)',
        },
      },
    ],
    link: '/about#kodehyve',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    icon: '/icons/github-actions.svg',
    category: { fr: 'CI/CD & SHIFT-LEFT', en: 'CI/CD & SHIFT-LEFT' },
    timing: { fr: '-90% Feedback', en: '-90% Feedback' },
    role: {
      fr: 'Industrialisation CI/CD : exécution parallèle & validation instantanée',
      en: 'Industrialized CI/CD: parallel runs & instant validation',
    },
    experiences: [
      {
        experience: 'kodehyve',
        label: { fr: 'Kodehyve', en: 'Kodehyve' },
        metric: {
          fr: 'Workflows PR-driven avec reporting et exécution distribuée',
          en: 'PR-driven workflows with reporting and distributed runs',
        },
      },
      {
        label: { fr: 'Projets & Portfolios', en: 'Projects & Portfolios' },
        metric: {
          fr: 'Déploiements automatisés sans friction sur GitHub Pages',
          en: 'Frictionless automated deployments to GitHub Pages',
        },
      },
    ],
    link: '/about#kodehyve',
  },
  {
    id: 'azure-devops',
    name: 'Azure DevOps',
    icon: '/icons/azure-devops.svg',
    category: { fr: 'CI/CD & RELEASE', en: 'CI/CD & RELEASE' },
    timing: { fr: '100% Automatisé', en: '100% Automated' },
    role: {
      fr: 'Pipelines multi-étapes et Quality Gates avant déploiement en prod',
      en: 'Multi-stage pipelines and Quality Gates before production deployment',
    },
    experiences: [
      {
        experience: 'raja',
        label: { fr: 'Raja (2021 – 2023)', en: 'Raja (2021 – 2023)' },
        metric: {
          fr: '100% de validation QA automatisée avant mise en production',
          en: '100% automated QA validation before production release',
        },
      },
    ],
    link: '/about#raja',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL & SQL',
    icon: '/icons/postgresql.svg',
    category: { fr: 'DATA & BACKEND', en: 'DATA & BACKEND' },
    timing: { fr: 'Données de Test', en: 'Test Data' },
    role: {
      fr: 'Automatisation de la génération, injection et nettoyage des données API',
      en: 'Automated generation, seeding and cleanup of API data',
    },
    experiences: [
      {
        experience: 'kodehyve',
        label: { fr: 'Kodehyve', en: 'Kodehyve' },
        metric: {
          fr: "Reproductibilité garantie des tests grâce à l'isolation SQL",
          en: 'Reproducible tests guaranteed by SQL isolation',
        },
      },
      {
        label: { fr: "Les Équier'Mômes", en: "Les Équier'Mômes" },
        metric: {
          fr: 'Schéma relationnel & persistance Next.js',
          en: 'Relational schema & Next.js persistence',
        },
      },
    ],
    link: '/about#kodehyve',
  },
  {
    id: 'csharp',
    name: 'C# / .NET',
    icon: '/icons/csharp.svg',
    category: { fr: 'LANGAGES & DEV', en: 'LANGUAGES & DEV' },
    timing: { fr: 'Architecture .NET', en: 'Architecture .NET' },
    role: {
      fr: 'Architecture Page Object Model, NUnit et intégration multi-squads',
      en: 'Page Object Model architecture, NUnit and multi-squad integration',
    },
    experiences: [
      {
        experience: 'enablon',
        label: { fr: 'Enablon (Wolters Kluwer)', en: 'Enablon (Wolters Kluwer)' },
        metric: {
          fr: '+30% de maintenabilité sur les suites Selenium C#',
          en: '+30% maintainability of the Selenium C# suites',
        },
      },
    ],
    link: '/about#enablon',
  },
  {
    id: 'python',
    name: 'Python',
    icon: '/icons/python.svg',
    category: { fr: 'SCRIPTING & DATA', en: 'SCRIPTING & DATA' },
    timing: { fr: 'Utilitaires & PyTest', en: 'Utilities & PyTest' },
    role: {
      fr: "Scripts d'automatisation, parsing de logs et génération de fixtures",
      en: 'Automation scripts, log parsing and fixture generation',
    },
    experiences: [
      {
        label: { fr: 'Ingénierie & R&D', en: 'Engineering & R&D' },
        metric: {
          fr: 'Mocks rapides de services et manipulation de jeux de données',
          en: 'Quick service mocks and dataset handling',
        },
      },
    ],
    link: '/about',
  },
  {
    id: 'java',
    name: 'Java',
    icon: '/icons/java.svg',
    category: { fr: 'LANGAGES & ENTERPRISE', en: 'LANGUAGES & ENTERPRISE' },
    timing: { fr: 'BDD & Enterprise', en: 'BDD & Enterprise' },
    role: {
      fr: "Frameworks BDD d'entreprise Cucumber + Selenium et support pédagogique",
      en: 'Enterprise Cucumber + Selenium BDD frameworks and teaching material',
    },
    experiences: [
      {
        experience: 'capgemini',
        label: { fr: 'Capgemini', en: 'Capgemini' },
        metric: {
          fr: "Framework BDD Java permettant l'automatisation par les fonctionnels",
          en: 'Java BDD framework that lets functional testers automate',
        },
      },
      {
        label: { fr: 'Formation YouTube', en: 'YouTube Course' },
        metric: {
          fr: 'Support complet du cursus SDET / Cucumber',
          en: 'Full material for the SDET / Cucumber course',
        },
      },
    ],
    link: '/formations',
  },
  {
    id: 'postman',
    name: 'Postman & Newman',
    icon: '/icons/postman.svg',
    category: { fr: 'API TESTING', en: 'API TESTING' },
    timing: { fr: 'REST & Contrats', en: 'REST & Contracts' },
    role: {
      fr: 'Validation fonctionnelle des APIs et exécution automatisée en CI',
      en: 'Functional API validation and automated runs in CI',
    },
    experiences: [
      {
        label: { fr: 'Kodehyve & E-Commerce', en: 'Kodehyve & E-Commerce' },
        metric: {
          fr: 'Collections de régression exécutées à chaque build',
          en: 'Regression collections run on every build',
        },
      },
    ],
    link: '/about',
  },
  {
    id: 'percy',
    name: 'Percy (BrowserStack)',
    icon: '/icons/percy.svg',
    category: { fr: 'VISUAL TESTING', en: 'VISUAL TESTING' },
    timing: { fr: '-15% Anomalies UI', en: '-15% UI Defects' },
    role: {
      fr: 'Tests de régression visuelle pixel-perfect multi-résolutions',
      en: 'Pixel-perfect visual regression tests across resolutions',
    },
    experiences: [
      {
        experience: 'raja',
        label: { fr: 'Raja (2021 – 2023)', en: 'Raja (2021 – 2023)' },
        metric: {
          fr: "-15% d'anomalies visuelles sur le tunnel d'achat critique",
          en: '-15% visual defects on the critical checkout flow',
        },
      },
    ],
    link: '/about#raja',
  },
  {
    id: 'cucumber',
    name: 'Cucumber & Gherkin',
    icon: '/icons/cucumber.svg',
    category: { fr: 'BDD & MÉTHODOLOGIE', en: 'BDD & METHODOLOGY' },
    timing: { fr: '3 Amigos', en: '3 Amigos' },
    role: {
      fr: 'Spécifications exécutables partagées entre Product, Dev et QA',
      en: 'Executable specifications shared by Product, Dev and QA',
    },
    experiences: [
      {
        experience: 'capgemini',
        label: { fr: 'Capgemini', en: 'Capgemini' },
        metric: {
          fr: "Déploiement du BDD à l'échelle pour clarifier le besoin client",
          en: 'BDD rolled out at scale to clarify client needs',
        },
      },
      {
        label: { fr: 'Formation Vidéo', en: 'Video Course' },
        metric: {
          fr: "Instructeur sur YouTube avec des centaines d'apprenants",
          en: 'YouTube instructor with hundreds of learners',
        },
      },
    ],
    link: '/formations',
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: '/icons/docker.svg',
    category: { fr: 'DEVOPS & ENVIRONNEMENTS', en: 'DEVOPS & ENVIRONMENTS' },
    timing: { fr: 'Reproductibilité', en: 'Reproducibility' },
    role: {
      fr: 'Conteneurisation des agents de test, Grid distribué et mocks',
      en: 'Containerized test runners, distributed Grid and mocks',
    },
    experiences: [
      {
        label: { fr: 'Enablon & Kodehyve', en: 'Enablon & Kodehyve' },
        metric: {
          fr: "Exécution isolée des suites sans dépendance d'OS",
          en: 'Isolated suite runs with no OS dependency',
        },
      },
    ],
    link: '/about',
  },
  {
    id: 'powerbi',
    name: 'Power BI & Q-KPIs',
    icon: '/icons/powerbi.svg',
    category: { fr: 'QUALIMÉTRIE & MANAGEMENT', en: 'QUALITY METRICS & MANAGEMENT' },
    timing: { fr: 'Aide à la Décision', en: 'Decision Support' },
    role: {
      fr: "Tableaux de bord d'analyse de qualité basés sur les données d'exécution",
      en: 'Quality analysis dashboards built on test run data',
    },
    experiences: [
      {
        experience: 'enablon',
        label: { fr: 'Enablon (Wolters Kluwer)', en: 'Enablon (Wolters Kluwer)' },
        metric: {
          fr: 'Dashboards managériaux guidant les décisions de releases',
          en: 'Management dashboards guiding release decisions',
        },
      },
    ],
    link: '/about#enablon',
  },
  {
    id: 'appium',
    name: 'Appium & Ranorex',
    icon: '/icons/appium.svg',
    category: { fr: 'MOBILE & APPLICATION', en: 'MOBILE & APPLICATIONS' },
    timing: { fr: 'Multi-Plateformes', en: 'Cross-Platform' },
    role: {
      fr: 'Automatisation de tests sur applications mobiles et riches',
      en: 'Test automation for mobile and rich client applications',
    },
    experiences: [
      {
        experience: 'enablon',
        label: { fr: 'Enablon', en: 'Enablon' },
        metric: {
          fr: 'Standardisation transversale multi-produits desktop & mobile',
          en: 'Cross-product standardization for desktop & mobile',
        },
      },
    ],
    link: '/about#enablon',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    icon: '/icons/nextjs.svg',
    category: { fr: 'DEV & FULLSTACK', en: 'DEV & FULLSTACK' },
    timing: { fr: 'Production • App Router', en: 'Production • App Router' },
    role: {
      fr: 'Architecture React Fullstack, Server Components & Actions',
      en: 'Fullstack React architecture, Server Components & Actions',
    },
    experiences: [
      {
        label: { fr: "Les Équier'Mômes", en: "Les Équier'Mômes" },
        metric: {
          fr: 'Portail associatif complet (App Router, Server Actions)',
          en: 'Complete nonprofit portal (App Router, Server Actions)',
        },
      },
      {
        label: { fr: 'Portfolio & Projets Perso', en: 'Portfolio & Side Projects' },
        metric: {
          fr: 'Web apps haute performance avec SEO optimisé',
          en: 'High-performance web apps with optimized SEO',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'react',
    name: 'React',
    icon: '/icons/react.svg',
    category: { fr: 'FRONTEND & UI', en: 'FRONTEND & UI' },
    timing: { fr: 'Moderne', en: 'Modern' },
    role: {
      fr: 'Composants interactifs modulaires & architectures réactives',
      en: 'Modular interactive components & reactive architectures',
    },
    experiences: [
      {
        label: { fr: 'Projets Perso & Open-Source', en: 'Side Projects & Open Source' },
        metric: {
          fr: 'Interfaces dynamiques, hooks avancés & design systems',
          en: 'Dynamic interfaces, advanced hooks & design systems',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'vuejs',
    name: 'Vue.js 3',
    icon: '/icons/vuejs.svg',
    category: { fr: 'FRONTEND & PWA', en: 'FRONTEND & PWA' },
    timing: { fr: 'Composition API', en: 'Composition API' },
    role: {
      fr: 'Développement réactif avec Pinia, Vite & animations tactiles',
      en: 'Reactive development with Pinia, Vite & touch animations',
    },
    experiences: [
      {
        label: { fr: 'Jolipas (PWA)', en: 'Jolipas (PWA)' },
        metric: {
          fr: 'Jeu éducatif interactif, fluidité 60fps & réactivité tactile',
          en: 'Interactive educational game, smooth 60fps & responsive touch',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    icon: '/icons/vercel.svg',
    category: { fr: 'DEPLOY & CLOUD', en: 'DEPLOY & CLOUD' },
    timing: { fr: 'Serverless Edge', en: 'Serverless Edge' },
    role: {
      fr: 'Déploiement continu automatisé, Edge Functions & monitoring',
      en: 'Automated continuous deployment, Edge Functions & monitoring',
    },
    experiences: [
      {
        label: { fr: "Les Équier'Mômes", en: "Les Équier'Mômes" },
        metric: {
          fr: 'Déploiement instantané à chaque git push avec zero-downtime',
          en: 'Instant zero-downtime deployment on every git push',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Pages',
    icon: '/icons/cloudflare.svg',
    category: { fr: 'EDGE & CDN', en: 'EDGE & CDN' },
    timing: { fr: 'Edge Hosting', en: 'Edge Hosting' },
    role: {
      fr: 'Hébergement edge ultra-rapide mondial, workers & sécurité',
      en: 'Ultra-fast global edge hosting, workers & security',
    },
    experiences: [
      {
        label: { fr: 'Jolipas App', en: 'Jolipas App' },
        metric: {
          fr: 'Distribution mondiale sur le réseau Cloudflare edge CDN',
          en: 'Worldwide delivery on the Cloudflare edge CDN',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    icon: '/icons/supabase.svg',
    category: { fr: 'BACKEND & BDD', en: 'BACKEND & DATABASE' },
    timing: { fr: 'BaaS Serverless', en: 'BaaS Serverless' },
    role: {
      fr: 'Backend as a Service, base PostgreSQL managée, Auth & Storage',
      en: 'Backend as a Service, managed PostgreSQL, Auth & Storage',
    },
    experiences: [
      {
        label: { fr: 'Jolipas & Apps', en: 'Jolipas & Apps' },
        metric: {
          fr: 'Gestion des utilisateurs, synchronisation temps réel & assets',
          en: 'User management, real-time sync & assets',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'resend',
    name: 'Resend API',
    icon: '/icons/resend.svg',
    category: { fr: 'EMAILS & NOTIFICATIONS', en: 'EMAILS & NOTIFICATIONS' },
    timing: { fr: 'Transactional API', en: 'Transactional API' },
    role: {
      fr: "Envoi d'e-mails transactionnels sécurisés et suivi de délivrabilité",
      en: 'Secure transactional emails and deliverability tracking',
    },
    experiences: [
      {
        label: { fr: "Les Équier'Mômes", en: "Les Équier'Mômes" },
        metric: {
          fr: "Confirmations automatiques d'inscriptions et planning bénévoles",
          en: 'Automatic sign-up confirmations and volunteer scheduling',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'web3forms',
    name: 'Web3Forms',
    icon: '/icons/web3forms.svg',
    category: { fr: 'FORM & SERVERLESS', en: 'FORM & SERVERLESS' },
    timing: { fr: 'Production', en: 'Production' },
    role: {
      fr: 'Passerelle formulaires serverless avec protection antispam & webhook',
      en: 'Serverless form gateway with spam protection & webhook',
    },
    experiences: [
      {
        label: { fr: 'Portfolio Anass Asrir', en: 'Portfolio Anass Asrir' },
        metric: {
          fr: 'Envoi direct des prises de contact sans backend lourd',
          en: 'Contact requests sent directly, without a heavy backend',
        },
      },
    ],
    link: '#',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    icon: '/icons/tailwindcss.svg',
    category: { fr: 'STYLING & DESIGN', en: 'STYLING & DESIGN' },
    timing: { fr: 'Design System', en: 'Design System' },
    role: {
      fr: 'Design system utility-first, animations et interfaces responsives',
      en: 'Utility-first design system, animations and responsive interfaces',
    },
    experiences: [
      {
        label: { fr: "Équier'Mômes & Beehive", en: "Équier'Mômes & Beehive" },
        metric: {
          fr: 'Design épuré, mode sombre et composants UI accessibles',
          en: 'Clean design, dark mode and accessible UI components',
        },
      },
    ],
    link: '/projects',
  },
  {
    id: 'vitest',
    name: 'Vitest',
    icon: '/icons/vitest.svg',
    category: { fr: 'TESTING & UNIT', en: 'TESTING & UNIT' },
    timing: { fr: 'Ultra-rapide', en: 'Ultra-fast' },
    role: {
      fr: "Tests unitaires et d'intégration ultra-rapides compatibles Vite",
      en: 'Ultra-fast Vite-compatible unit and integration tests',
    },
    experiences: [
      {
        label: { fr: 'Jolipas App', en: 'Jolipas App' },
        metric: {
          fr: "Validation des composants Vue et calculs d'états Pinia",
          en: 'Validation of Vue components and Pinia state logic',
        },
      },
    ],
    link: '/projects',
  },
] as const satisfies readonly Stack[];
