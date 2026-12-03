/** Official logos of the tools named in the articles (public/icons) */
export const tools = {
  cloudflare: { name: 'Cloudflare', logo: '/icons/cloudflare.svg' },
  cucumber: { name: 'Cucumber', logo: '/icons/cucumber.svg' },
  gitlab: { name: 'GitLab', logo: '/icons/gitlab.svg' },
  infisical: { name: 'Infisical', logo: '/icons/infisical.svg' },
  jira: { name: 'Jira', logo: '/icons/jira.svg' },
  playwright: { name: 'Playwright', logo: '/icons/playwright.svg' },
  sonarqube: { name: 'SonarQube', logo: '/icons/sonarqube.svg' },
  tailwindcss: { name: 'Tailwind CSS', logo: '/icons/tailwindcss.svg' },
  typescript: { name: 'TypeScript', logo: '/icons/typescript.svg' },
  vitest: { name: 'Vitest', logo: '/icons/vitest.svg' },
  vuejs: { name: 'Vue.js', logo: '/icons/vuejs.svg' },
} as const satisfies Record<string, { name: string; logo: string }>;

export type ToolId = keyof typeof tools;
