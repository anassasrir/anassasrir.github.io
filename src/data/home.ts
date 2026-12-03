import type { Localized } from '../i18n';
import { profile } from './profile';

/** Home page hub: the pitch under the name, the two actions, then the links */

export const pitch: Localized = {
  fr: "Depuis 2016, j'aide les équipes produit (FinTech, SaaS, e-commerce) à livrer plus vite sans régressions : stratégie QA, tests automatisés fiables en CI et pilotage par les métriques.",
  en: "Since 2016, I've helped product teams (FinTech, SaaS, e-commerce) ship faster without regressions: QA strategy, reliable automated tests in CI, and quality driven by metrics.",
};

/** A social network: its name is the same in every language */
export interface SocialLink {
  href: string;
  label: string;
  /** SVG path in a 24×24 box */
  icon: string;
}

/** A section of the site; its address is the French one, localized when rendered */
export interface SectionLink {
  href: string;
  label: Localized;
  /** Tooltip */
  title: Localized;
}

export const socialLinks = [
  {
    href: profile.socials.linkedin,
    label: 'LinkedIn',
    icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  },
  {
    href: profile.socials.github,
    label: 'GitHub',
    icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
] as const satisfies readonly SocialLink[];

/** The site's sections, a discreet row of links */
export const sectionLinks = [
  {
    href: '/about',
    label: { fr: 'Parcours', en: 'Career' },
    title: { fr: 'Parcours et chiffres clés', en: 'Career and key figures' },
  },
  {
    href: '/projects',
    label: { fr: 'Projets Perso', en: 'Side Projects' },
    title: { fr: 'Projets personnels et dev', en: 'Personal and dev projects' },
  },
  {
    href: '/formations',
    label: { fr: 'Formations', en: 'Courses' },
    title: { fr: 'Espace Formations et cours vidéo', en: 'Courses and video lessons' },
  },
  {
    href: '/blog',
    label: { fr: 'Blog', en: 'Blog' },
    title: {
      fr: "Blog : retours d'expérience en ingénierie qualité",
      en: 'Blog: field notes on quality engineering',
    },
  },
] as const satisfies readonly SectionLink[];

interface CvVersion {
  lang: string;
  file: string;
  badgeTitle: Localized;
  /** Each version is named in its own language */
  label: string;
  flag: { src: string; alt: Localized };
  toast: Localized;
}

/** CV versions offered by the download menu */
export const cvVersions = [
  {
    lang: 'fr',
    file: profile.cv.fr,
    badgeTitle: { fr: 'Télécharger le CV en Français', en: 'Download the resume in French' },
    label: 'Version Française',
    flag: { src: '/icons/flag-fr.svg', alt: { fr: 'Drapeau France', en: 'French flag' } },
    toast: {
      fr: 'Téléchargement du CV en Français lancé !',
      en: 'French resume download started!',
    },
  },
  {
    lang: 'en',
    file: profile.cv.en,
    badgeTitle: { fr: 'Download Resume in English', en: 'Download the resume in English' },
    label: 'English Version',
    flag: { src: '/icons/flag-gb.svg', alt: { fr: 'Drapeau Royaume-Uni', en: 'British flag' } },
    toast: { fr: 'English Resume download started!', en: 'English resume download started!' },
  },
] as const satisfies readonly CvVersion[];
