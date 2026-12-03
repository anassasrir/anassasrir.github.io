import type { Localized } from '../i18n';

/** Content of the About page (/about) besides the jobs, which are in experiences.ts */

export interface KeyFigure {
  /** Shown value; `years` shows the years of experience, kept current by BaseLayout */
  value: string;
  label: Localized;
  description: Localized;
}

/** Key figures, in display order */
export const keyFigures = [
  {
    value: 'years',
    label: { fr: "Années d'Expertise", en: 'Years of Expertise' },
    description: {
      fr: 'En tant que SDET Architect, QA Lead et ingénieur automatisation sur des écosystèmes complexes.',
      en: 'As an SDET Architect, QA Lead and automation engineer on complex ecosystems.',
    },
  },
  {
    value: '-90%',
    label: { fr: 'Temps de Test Manuel', en: 'Manual Testing Time' },
    description: {
      fr: "Économisé grâce à l'automatisation E2E/API intégrée dès la phase de Pull Request.",
      en: 'Saved with E2E/API automation built into the Pull Request stage.',
    },
  },
  {
    value: '30+',
    label: { fr: 'Projets Livrés', en: 'Projects Delivered' },
    description: {
      fr: "Dans la FinTech, le SaaS, la PropTech, l'E-commerce à haute disponibilité et l'assurance.",
      en: 'In FinTech, SaaS, PropTech, high-availability e-commerce and insurance.',
    },
  },
  {
    value: '2 500+',
    label: { fr: 'Défauts Critiques Évités', en: 'Critical Defects Prevented' },
    description: {
      fr: 'Détectés en amont de la production grâce aux boucles de feedback ultra-rapides et tests visuels.',
      en: 'Caught before production thanks to very fast feedback loops and visual tests.',
    },
  },
] as const satisfies readonly KeyFigure[];

/** Certifications and practices */
export const certifications = [
  'ISTQB® Certified Tester',
  'Certified ScrumMaster® (CSM®)',
  'Shift-Left Testing',
  'BDD (Behavior-Driven Development)',
  'Q-KPIs & Power BI Analytics',
] as const;

export interface SkillFamily {
  icon: string;
  name: Localized;
  description: Localized;
  tools: readonly string[];
}

/** Skills, grouped by family */
export const skillFamilies = [
  {
    icon: '🧪',
    name: { fr: 'Automatisation QA & Tests', en: 'QA Automation & Testing' },
    description: {
      fr: 'Frameworks E2E, mobile, API, validation visuelle et tests unitaires.',
      en: 'E2E, mobile and API frameworks, visual validation and unit tests.',
    },
    tools: [
      'Playwright-BDD',
      'Playwright',
      'Cypress',
      'Selenium WebDriver',
      'Cucumber',
      'Percy',
      'Vitest',
    ],
  },
  {
    icon: '💻',
    name: { fr: 'Développement & Web', en: 'Development & Web' },
    description: {
      fr: 'Applications web modernes, typage strict, architecture fullstack & PWA.',
      en: 'Modern web applications, strict typing, fullstack architecture & PWA.',
    },
    tools: [
      'Next.js',
      'React',
      'Vue.js 3',
      'Tailwind CSS',
      'TypeScript',
      'C# .NET',
      'Python',
      'Java',
    ],
  },
  {
    icon: '☁️',
    name: { fr: 'Cloud, Edge & CI/CD', en: 'Cloud, Edge & CI/CD' },
    description: {
      fr: 'Industrialisation des pipelines, conteneurs, hébergement serverless & edge.',
      en: 'Industrialized pipelines, containers, serverless & edge hosting.',
    },
    tools: [
      'GitLab CI',
      'GitHub Actions',
      'Azure DevOps',
      'Docker',
      'Cloudflare Zero Trust',
      'Infisical',
      'Vercel',
    ],
  },
  {
    icon: '🗄️',
    name: { fr: 'Data, Backend & APIs', en: 'Data, Backend & APIs' },
    description: {
      fr: 'Bases de données SQL, BaaS, qualimétrie de release, formulaires & e-mails.',
      en: 'SQL databases, BaaS, release quality metrics, forms & emails.',
    },
    tools: ['PostgreSQL', 'Supabase', 'Postman', 'Resend API', 'Web3Forms', 'Power BI'],
  },
] as const satisfies readonly SkillFamily[];
