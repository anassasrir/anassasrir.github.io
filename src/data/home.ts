import { profile } from './profile';
import type { ToolId } from './tools';

/** Home page hub: the pitch under the name, then the rows of links */

export const pitch =
  "J'aide les équipes produit et tech à accélérer leurs cycles de livraison sans compromis sur la qualité, grâce à une ingénierie QA moderne, des tests automatisés robustes et une culture Shift-Left orientée impact.";

export interface HubLink {
  href: string;
  label: string;
  /** Tooltip */
  title: string;
  /** SVG path in a 24×24 box */
  icon: string;
}

export const socialLinks = [
  {
    href: profile.socials.linkedin,
    label: 'LinkedIn',
    title: 'LinkedIn',
    icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  },
  {
    href: profile.socials.github,
    label: 'GitHub',
    title: 'GitHub',
    icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
] as const satisfies readonly HubLink[];

/** The site's sections, side by side on one row */
export const sectionLinks = [
  {
    href: '/about',
    label: 'Parcours',
    title: 'Parcours et chiffres clés',
    icon: 'M4 19h16v2H4v-2zm2-8h3v6H6v-6zm5-6h3v12h-3V5zm5 4h3v8h-3V9z',
  },
  {
    href: '/projects',
    label: 'Projets Perso',
    title: 'Projets personnels et dev',
    icon: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
  },
  {
    href: '/formations',
    label: 'Formations',
    title: 'Espace Formations et cours vidéo',
    icon: 'M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-9 11V9l5 3-5 3z',
  },
  {
    href: '/blog',
    label: 'Blog',
    title: "Blog : retours d'expérience en ingénierie qualité",
    icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  },
] as const satisfies readonly HubLink[];

/** CV versions offered by the download menu */
export const cvVersions = [
  {
    lang: 'fr',
    file: profile.cv.fr,
    badgeTitle: 'Télécharger le CV en Français',
    label: 'Version Française',
    flag: { src: '/icons/flag-fr.svg', alt: 'Drapeau France' },
    toast: 'Téléchargement du CV en Français lancé !',
  },
  {
    lang: 'en',
    file: profile.cv.en,
    badgeTitle: 'Download Resume in English',
    label: 'English Version',
    flag: { src: '/icons/flag-gb.svg', alt: 'Drapeau Royaume-Uni' },
    toast: 'English Resume download started!',
  },
] as const;

/*
 * Home page under review (/home-1): a full landing page.
 * /home-2 is a simplified hub; one of the two will replace the current home page.
 */

/** Years since the first job, as shared.js shows them ("10+") */
export function yearsOfExperience(today = new Date()) {
  const start = new Date(profile.careerStartDate);
  let years = today.getFullYear() - start.getFullYear();
  if (today < new Date(today.getFullYear(), start.getMonth(), start.getDate())) years--;
  return Math.max(1, years);
}

/** Sectors worked in, as listed on the About page */
export const sectors = ['FinTech', 'SaaS', 'PropTech', 'E-commerce', 'Assurance'] as const;

/** Tools of everyday work, shown with their logos */
export const coreStack = [
  'playwright',
  'cypress',
  'selenium',
  'appium',
  'typescript',
  'githubactions',
  'gitlab',
  'jira',
] as const satisfies readonly ToolId[];

export interface Pillar {
  title: string;
  text: string;
  /** A result that backs it */
  proof: string;
  /** SVG path in a 24×24 box, drawn as a line */
  icon: string;
}

/** "Ce que j'apporte" */
export const pillars = [
  {
    title: 'Une stratégie qualité partagée',
    text: 'Rattaché au CTO, je définis la stratégie de test, les standards et les processus Shift-Left adoptés par toutes les équipes, de la user story à la mise en production.',
    proof: '4 squads accompagnées chez Anatec / WeSave',
    icon: 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4zm-3.5 10l2.5 2.5 5-5',
  },
  {
    title: 'Des tests automatisés fiables',
    text: "Des suites E2E, API et visuelles qui tournent à chaque merge request et bloquent les régressions avant qu'elles n'atteignent les utilisateurs.",
    proof: 'Une suite de 6 à 8 h ramenée à quelques minutes, 0 % de tests instables',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  },
  {
    title: 'Une qualité pilotée par les chiffres',
    text: 'Indicateurs DORA, couverture par epic et tableaux de bord : chacun voit où la qualité progresse et où agir en priorité.',
    proof: 'Taux de bugs échappés en production passé de 69 % à 8 %',
    icon: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  },
] as const satisfies readonly Pillar[];

/** Projects shown on the landing page, in order */
export const featuredProjectIds = ['gemat', 'equier', 'formation-sdet'] as const;
