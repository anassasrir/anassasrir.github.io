import type { ExperienceId } from './experiences';

export interface StackUse {
  /** Job this use comes from, when it is one of the experiences */
  experience?: ExperienceId;
  /** Text shown on the card */
  label: string;
  metric: string;
}

export interface Stack {
  id: string;
  name: string;
  icon: string;
  category: string;
  timing: string;
  role: string;
  experiences: readonly StackUse[];
  link: string;
}

/** Technologies of the Catch My Stack game */
export const stacks = [
  {
    "id": "cypress",
    "name": "Cypress",
    "icon": "icons/cypress.svg",
    "category": "AUTOMATION E2E",
    "timing": "4+ ans • Production",
    "role": "Architecture E2E TypeScript & validation des Pull Requests",
    "experiences": [
      {
        "experience": "kodehyve",
        "label": "Kodehyve (2023 – 2026)",
        "metric": "Processus PR Shift-Left & retour sous 5 min (-90% temps)"
      },
      {
        "experience": "raja",
        "label": "Raja (2021 – 2023)",
        "metric": "Tunnels d'achat & parcours de paiement critiques"
      }
    ],
    "link": "/about#kodehyve"
  },
  {
    "id": "playwright",
    "name": "Playwright",
    "icon": "icons/playwright.svg",
    "category": "AUTOMATION E2E",
    "timing": "Production FinTech",
    "role": "Architecture Playwright-BDD, Living Documentation & Cockpit Qualité TMS",
    "experiences": [
      {
        "experience": "anatec",
        "label": "Anatec / WeSave (Depuis 2026)",
        "metric": "Architecture 100% Playwright-BDD, TMS & 151+ scénarios"
      },
      {
        "label": "Projets Perso & R&D",
        "metric": "Suites de tests résilientes, traces interactives & isolation"
      }
    ],
    "link": "/about#anatec"
  },
  {
    "id": "selenium",
    "name": "Selenium WebDriver",
    "icon": "icons/selenium.svg",
    "category": "ENTERPRISE QA",
    "timing": "6+ ans • Standard",
    "role": "Frameworks Page Object Model d'entreprise (C# & Java) et Grid",
    "experiences": [
      {
        "experience": "enablon",
        "label": "Enablon (2018 – 2021)",
        "metric": "Harmonisation multi-squads en Selenium C# .NET"
      },
      {
        "experience": "capgemini",
        "label": "Capgemini (2016 – 2018)",
        "metric": "Migration réussie HP UFT vers Selenium open-source"
      },
      {
        "label": "YouTube",
        "metric": "Auteur d'une formation vidéo complète de A à Z"
      }
    ],
    "link": "/formations"
  },
  {
    "id": "typescript",
    "name": "TypeScript / JS",
    "icon": "icons/typescript.svg",
    "category": "LANGAGES & DEV",
    "timing": "Quotidien",
    "role": "Typage strict, architecture logicielle des frameworks et web apps",
    "experiences": [
      {
        "experience": "kodehyve",
        "label": "Kodehyve",
        "metric": "Socle robuste Cypress + TypeScript pour toute la squad"
      },
      {
        "label": "Projets Web",
        "metric": "Développement d'applications complètes (Next.js, PWA)"
      }
    ],
    "link": "/about#kodehyve"
  },
  {
    "id": "github-actions",
    "name": "GitHub Actions",
    "icon": "icons/github-actions.svg",
    "category": "CI/CD & SHIFT-LEFT",
    "timing": "-90% Feedback",
    "role": "Industrialisation CI/CD : exécution parallèle & validation instantanée",
    "experiences": [
      {
        "experience": "kodehyve",
        "label": "Kodehyve",
        "metric": "Workflows PR-driven avec reporting et exécution distribuée"
      },
      {
        "label": "Projets & Portfolios",
        "metric": "Déploiements automatisés sans friction sur GitHub Pages"
      }
    ],
    "link": "/about#kodehyve"
  },
  {
    "id": "azure-devops",
    "name": "Azure DevOps",
    "icon": "icons/azure-devops.svg",
    "category": "CI/CD & RELEASE",
    "timing": "100% Automatisé",
    "role": "Pipelines multi-étapes et Quality Gates avant déploiement en prod",
    "experiences": [
      {
        "experience": "raja",
        "label": "Raja (2021 – 2023)",
        "metric": "100% de validation QA automatisée avant mise en production"
      }
    ],
    "link": "/about#raja"
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL & SQL",
    "icon": "icons/postgresql.svg",
    "category": "DATA & BACKEND",
    "timing": "Données de Test",
    "role": "Automatisation de la génération, injection et nettoyage des données API",
    "experiences": [
      {
        "experience": "kodehyve",
        "label": "Kodehyve",
        "metric": "Reproductibilité garantie des tests grâce à l'isolation SQL"
      },
      {
        "label": "Les Équier'Mômes",
        "metric": "Schéma relationnel & persistance Next.js"
      }
    ],
    "link": "/about#kodehyve"
  },
  {
    "id": "csharp",
    "name": "C# / .NET",
    "icon": "icons/csharp.svg",
    "category": "LANGAGES & DEV",
    "timing": "Architecture .NET",
    "role": "Architecture Page Object Model, NUnit et intégration multi-squads",
    "experiences": [
      {
        "experience": "enablon",
        "label": "Enablon (Wolters Kluwer)",
        "metric": "+30% de maintenabilité sur les suites Selenium C#"
      }
    ],
    "link": "/about#enablon"
  },
  {
    "id": "python",
    "name": "Python",
    "icon": "icons/python.svg",
    "category": "SCRIPTING & DATA",
    "timing": "Utilitaires & PyTest",
    "role": "Scripts d'automatisation, parsing de logs et génération de fixtures",
    "experiences": [
      {
        "label": "Ingénierie & R&D",
        "metric": "Mocks rapides de services et manipulation de jeux de données"
      }
    ],
    "link": "/about"
  },
  {
    "id": "java",
    "name": "Java",
    "icon": "icons/java.svg",
    "category": "LANGAGES & ENTERPRISE",
    "timing": "BDD & Enterprise",
    "role": "Frameworks BDD d'entreprise Cucumber + Selenium et support pédagogique",
    "experiences": [
      {
        "experience": "capgemini",
        "label": "Capgemini",
        "metric": "Framework BDD Java permettant l'automatisation par les fonctionnels"
      },
      {
        "label": "Formation YouTube",
        "metric": "Support complet du cursus SDET / Cucumber"
      }
    ],
    "link": "/formations"
  },
  {
    "id": "postman",
    "name": "Postman & Newman",
    "icon": "icons/postman.svg",
    "category": "API TESTING",
    "timing": "REST & Contrats",
    "role": "Validation fonctionnelle des APIs et exécution automatisée en CI",
    "experiences": [
      {
        "label": "Kodehyve & E-Commerce",
        "metric": "Collections de régression exécutées à chaque build"
      }
    ],
    "link": "/about"
  },
  {
    "id": "percy",
    "name": "Percy (BrowserStack)",
    "icon": "icons/percy.svg",
    "category": "VISUAL TESTING",
    "timing": "-15% Anomalies UI",
    "role": "Tests de régression visuelle pixel-perfect multi-résolutions",
    "experiences": [
      {
        "experience": "raja",
        "label": "Raja (2021 – 2023)",
        "metric": "-15% d'anomalies visuelles sur le tunnel d'achat critique"
      }
    ],
    "link": "/about#raja"
  },
  {
    "id": "cucumber",
    "name": "Cucumber & Gherkin",
    "icon": "icons/cucumber.svg",
    "category": "BDD & MÉTHODOLOGIE",
    "timing": "3 Amigos",
    "role": "Spécifications exécutables partagées entre Product, Dev et QA",
    "experiences": [
      {
        "experience": "capgemini",
        "label": "Capgemini",
        "metric": "Déploiement du BDD à l'échelle pour clarifier le besoin client"
      },
      {
        "label": "Formation Vidéo",
        "metric": "Instructeur sur YouTube avec des centaines d'apprenants"
      }
    ],
    "link": "/formations"
  },
  {
    "id": "docker",
    "name": "Docker",
    "icon": "icons/docker.svg",
    "category": "DEVOPS & ENVIRONNEMENTS",
    "timing": "Reproductibilité",
    "role": "Conteneurisation des agents de test, Grid distribué et mocks",
    "experiences": [
      {
        "label": "Enablon & Kodehyve",
        "metric": "Exécution isolée des suites sans dépendance d'OS"
      }
    ],
    "link": "/about"
  },
  {
    "id": "powerbi",
    "name": "Power BI & Q-KPIs",
    "icon": "icons/powerbi.svg",
    "category": "QUALIMÉTRIE & MANAGEMENT",
    "timing": "Aide à la Décision",
    "role": "Tableaux de bord d'analyse de qualité basés sur les données d'exécution",
    "experiences": [
      {
        "experience": "enablon",
        "label": "Enablon (Wolters Kluwer)",
        "metric": "Dashboards managériaux guidant les décisions de releases"
      }
    ],
    "link": "/about#enablon"
  },
  {
    "id": "appium",
    "name": "Appium & Ranorex",
    "icon": "icons/appium.svg",
    "category": "MOBILE & APPLICATION",
    "timing": "Multi-Plateformes",
    "role": "Automatisation de tests sur applications mobiles et riches",
    "experiences": [
      {
        "experience": "enablon",
        "label": "Enablon",
        "metric": "Standardisation transversale multi-produits desktop & mobile"
      }
    ],
    "link": "/about#enablon"
  },
  {
    "id": "nextjs",
    "name": "Next.js",
    "icon": "icons/nextjs.svg",
    "category": "DEV & FULLSTACK",
    "timing": "Production • App Router",
    "role": "Architecture React Fullstack, Server Components & Actions",
    "experiences": [
      {
        "label": "Les Équier'Mômes",
        "metric": "Portail associatif complet (App Router, Server Actions)"
      },
      {
        "label": "Portfolio & Projets Perso",
        "metric": "Web apps haute performance avec SEO optimisé"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "react",
    "name": "React",
    "icon": "icons/react.svg",
    "category": "FRONTEND & UI",
    "timing": "Moderne",
    "role": "Composants interactifs modulaires & architectures réactives",
    "experiences": [
      {
        "label": "Projets Perso & Open-Source",
        "metric": "Interfaces dynamiques, hooks avancés & design systems"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "vuejs",
    "name": "Vue.js 3",
    "icon": "icons/vuejs.svg",
    "category": "FRONTEND & PWA",
    "timing": "Composition API",
    "role": "Développement réactif avec Pinia, Vite & animations tactiles",
    "experiences": [
      {
        "label": "Jolipas (PWA)",
        "metric": "Jeu éducatif interactif, fluidité 60fps & réactivité tactile"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "vercel",
    "name": "Vercel",
    "icon": "icons/vercel.svg",
    "category": "DEPLOY & CLOUD",
    "timing": "Serverless Edge",
    "role": "Déploiement continu automatisé, Edge Functions & monitoring",
    "experiences": [
      {
        "label": "Les Équier'Mômes",
        "metric": "Déploiement instantané à chaque git push avec zero-downtime"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "cloudflare",
    "name": "Cloudflare Pages",
    "icon": "icons/cloudflare.svg",
    "category": "EDGE & CDN",
    "timing": "Edge Hosting",
    "role": "Hébergement edge ultra-rapide mondial, workers & sécurité",
    "experiences": [
      {
        "label": "Jolipas App",
        "metric": "Distribution mondiale sur le réseau Cloudflare edge CDN"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "supabase",
    "name": "Supabase",
    "icon": "icons/supabase.svg",
    "category": "BACKEND & BDD",
    "timing": "BaaS Serverless",
    "role": "Backend as a Service, base PostgreSQL managée, Auth & Storage",
    "experiences": [
      {
        "label": "Jolipas & Apps",
        "metric": "Gestion des utilisateurs, synchronisation temps réel & assets"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "resend",
    "name": "Resend API",
    "icon": "icons/resend.svg",
    "category": "EMAILS & NOTIFICATIONS",
    "timing": "Transactional API",
    "role": "Envoi d'e-mails transactionnels sécurisés et suivi de délivrabilité",
    "experiences": [
      {
        "label": "Les Équier'Mômes",
        "metric": "Confirmations automatiques d'inscriptions et planning bénévoles"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "web3forms",
    "name": "Web3Forms",
    "icon": "icons/web3forms.svg",
    "category": "FORM & SERVERLESS",
    "timing": "Production",
    "role": "Passerelle formulaires serverless avec protection antispam & webhook",
    "experiences": [
      {
        "label": "Portfolio Anass Asrir",
        "metric": "Envoi direct des prises de contact sans backend lourd"
      }
    ],
    "link": "#"
  },
  {
    "id": "tailwindcss",
    "name": "Tailwind CSS",
    "icon": "icons/tailwindcss.svg",
    "category": "STYLING & DESIGN",
    "timing": "Design System",
    "role": "Design system utility-first, animations et interfaces responsives",
    "experiences": [
      {
        "label": "Équier'Mômes & Beehive",
        "metric": "Design épuré, mode sombre et composants UI accessibles"
      }
    ],
    "link": "/projects"
  },
  {
    "id": "vitest",
    "name": "Vitest",
    "icon": "icons/vitest.svg",
    "category": "TESTING & UNIT",
    "timing": "Ultra-rapide",
    "role": "Tests unitaires et d'intégration ultra-rapides compatibles Vite",
    "experiences": [
      {
        "label": "Jolipas App",
        "metric": "Validation des composants Vue et calculs d'états Pinia"
      }
    ],
    "link": "/projects"
  }
] as const satisfies readonly Stack[];
