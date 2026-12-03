/** Content of the About page (/about) besides the jobs, which are in experiences.ts */

export interface KeyFigure {
  /** Shown value; `years` shows the years of experience, kept current by BaseLayout */
  value: string;
  label: string;
  description: string;
}

/** Key figures, in display order */
export const keyFigures = [
  {
    value: 'years',
    label: "Années d'Expertise",
    description:
      'En tant que SDET Architect, QA Lead et ingénieur automatisation sur des écosystèmes complexes.',
  },
  {
    value: '-90%',
    label: 'Temps de Test Manuel',
    description:
      "Économisé grâce à l'automatisation E2E/API intégrée dès la phase de Pull Request.",
  },
  {
    value: '30+',
    label: 'Projets Livrés',
    description:
      "Dans la FinTech, le SaaS, la PropTech, l'E-commerce à haute disponibilité et l'assurance.",
  },
  {
    value: '2 500+',
    label: 'Défauts Critiques Évités',
    description:
      'Détectés en amont de la production grâce aux boucles de feedback ultra-rapides et tests visuels.',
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
  name: string;
  description: string;
  tools: readonly string[];
}

/** Skills, grouped by family */
export const skillFamilies = [
  {
    icon: '🧪',
    name: 'Automatisation QA & Tests',
    description: 'Frameworks E2E, mobile, API, validation visuelle et tests unitaires.',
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
    name: 'Développement & Web',
    description: 'Applications web modernes, typage strict, architecture fullstack & PWA.',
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
    name: 'Cloud, Edge & CI/CD',
    description: 'Industrialisation des pipelines, conteneurs, hébergement serverless & edge.',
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
    name: 'Data, Backend & APIs',
    description: 'Bases de données SQL, BaaS, qualimétrie de release, formulaires & e-mails.',
    tools: ['PostgreSQL', 'Supabase', 'Postman', 'Resend API', 'Web3Forms', 'Power BI'],
  },
] as const satisfies readonly SkillFamily[];
