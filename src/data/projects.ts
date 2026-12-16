import { playlist } from './formations';
import type { Localized } from '../i18n';
import type { ToolId } from './tools';
import type { SearchText } from './types';

export type ProjectKind = 'qa' | 'dev' | 'video';

/** Picture at the top of a card: a screenshot, or the logos of the project's main tools */
export type ProjectCover =
  { kind: 'image'; src: string; alt: Localized } | { kind: 'logos'; tools: readonly ToolId[] };

export interface Project {
  id: string;
  kind: ProjectKind;
  /** External link, or a page of the site (French address, localized when rendered) */
  url: string;
  /** Text of the link at the bottom of the card */
  linkLabel: Localized;
  title: Localized;
  status: { label: Localized; tone?: 'live' };
  /** The need, what was built, and what it brings */
  problem: Localized;
  solution: Localized;
  result: Localized;
  /** Shown with their official logos */
  stack: readonly ToolId[];
  cover: ProjectCover;
  /** ⌘K palette: emoji of the result and extra search terms */
  search: Pick<SearchText, 'icon' | 'keywords'>;
}

/** Sections of /projects, in display order */
export const projectCategories = [
  {
    kind: 'qa',
    title: { fr: 'Automatisation des tests', en: 'Test automation' },
    intro: {
      fr: 'Des frameworks complets, du web au mobile, prêts à tourner en intégration continue.',
      en: 'Complete frameworks, from web to mobile, ready to run in continuous integration.',
    },
  },
  {
    kind: 'dev',
    title: { fr: 'Applications web', en: 'Web applications' },
    intro: {
      fr: 'Des sites en production, conçus et développés de bout en bout.',
      en: 'Sites in production, designed and built end to end.',
    },
  },
  {
    kind: 'video',
    title: { fr: 'Formation', en: 'Course' },
    intro: {
      fr: 'Transmettre la méthode : une formation vidéo gratuite, en français.',
      en: 'Passing on the method: a free video course, in French.',
    },
  },
] as const satisfies readonly { kind: ProjectKind; title: Localized; intro: Localized }[];

export const projects = [
  {
    id: 'cypress',
    kind: 'qa',
    url: 'https://github.com/anassasrir/cypress-tests',
    linkLabel: { fr: 'Voir le code', en: 'View the code' },
    title: {
      fr: "Tests E2E Cypress d'une application bancaire",
      en: 'Cypress E2E tests for a banking app',
    },
    status: { label: { fr: 'Open source', en: 'Open source' } },
    problem: {
      fr: "Prouver qu'une suite E2E reste maintenable sur une vraie application bancaire.",
      en: 'Prove that an E2E suite stays maintainable on a real banking app.',
    },
    solution: {
      fr: 'Page Objects, commandes Cypress et CI GitHub Actions avec PostgreSQL.',
      en: 'Page Objects, Cypress commands and GitHub Actions CI with PostgreSQL.',
    },
    result: {
      fr: 'Chaque pull request est validée de bout en bout avant la fusion.',
      en: 'Every pull request is validated end to end before merging.',
    },
    stack: ['cypress', 'javascript', 'githubactions', 'postgresql'],
    cover: { kind: 'logos', tools: ['cypress', 'javascript'] },
    search: {
      icon: '⚡',
      keywords: [
        'cypress',
        'e2e',
        'end-to-end',
        'page object',
        'github actions',
        'ci/cd',
        'realworld',
        'banque',
      ],
    },
  },
  {
    id: 'selenium',
    kind: 'qa',
    url: 'https://github.com/anassasrir/selenium-framework',
    linkLabel: { fr: 'Voir le code', en: 'View the code' },
    title: {
      fr: 'Framework BDD Selenium, Cucumber et Java',
      en: 'Selenium, Cucumber and Java BDD framework',
    },
    status: { label: { fr: 'Open source', en: 'Open source' } },
    problem: {
      fr: 'Aller au-delà des exemples isolés des tutoriels.',
      en: 'Go beyond the isolated examples of tutorials.',
    },
    solution: {
      fr: "BDD avec Cucumber, Page Objects Selenium et tests d'API RestAssured.",
      en: 'BDD with Cucumber, Selenium Page Objects and RestAssured API tests.',
    },
    result: {
      fr: `Le code complet de ma formation vidéo (${playlist.length} vidéos).`,
      en: `The full code of my video course (${playlist.length} videos).`,
    },
    stack: ['java', 'selenium', 'cucumber'],
    cover: { kind: 'logos', tools: ['selenium', 'java'] },
    search: {
      icon: '🎯',
      keywords: [
        'selenium',
        'webdriver',
        'cucumber',
        'gherkin',
        'bdd',
        'java',
        'maven',
        'restassured',
        'api',
        'page object',
      ],
    },
  },
  {
    id: 'gemat',
    kind: 'qa',
    url: 'https://github.com/anassasrir/GEMAT',
    linkLabel: { fr: 'Voir le code', en: 'View the code' },
    title: { fr: 'GEMAT : tests mobiles de jeux Unity', en: 'GEMAT: mobile tests for Unity games' },
    status: { label: { fr: 'Open source', en: 'Open source' } },
    problem: {
      fr: "Un jeu Unity n'expose aucun élément qu'Appium puisse cibler.",
      en: 'A Unity game exposes no element that Appium can target.',
    },
    solution: {
      fr: 'Interactions par coordonnées, image ou couleur, en C#/.NET sur Appium.',
      en: 'Interactions by coordinates, image or color, in C#/.NET on Appium.',
    },
    result: {
      fr: 'Des parcours de jeu automatisés sur Android et iOS.',
      en: 'Automated game journeys on Android and iOS.',
    },
    stack: ['csharp', 'dotnet', 'appium'],
    cover: { kind: 'logos', tools: ['appium', 'csharp'] },
    search: {
      icon: '🎮',
      keywords: [
        'gemat',
        'unity',
        'jeu',
        'jeux',
        'game',
        'mobile',
        'appium',
        'c#',
        '.net',
        'dotnet',
        'android',
        'ios',
        'reconnaissance d image',
      ],
    },
  },
  {
    id: 'appium',
    kind: 'qa',
    url: 'https://github.com/anassasrir/Appium',
    linkLabel: { fr: 'Voir le code', en: 'View the code' },
    title: { fr: 'Tests mobiles Appium et WebdriverIO', en: 'Appium and WebdriverIO mobile tests' },
    status: { label: { fr: 'Open source', en: 'Open source' } },
    problem: {
      fr: 'Tester une app mobile sur Android et iOS sans écrire les tests deux fois.',
      en: 'Test a mobile app on Android and iOS without writing the tests twice.',
    },
    solution: {
      fr: 'Une configuration WebdriverIO commune et des Page Objects TypeScript.',
      en: 'One shared WebdriverIO configuration and TypeScript Page Objects.',
    },
    result: {
      fr: 'Rapports Allure, JUnit et vidéo, avec notification Slack.',
      en: 'Allure, JUnit and video reports, with Slack notifications.',
    },
    stack: ['appium', 'webdriverio', 'typescript'],
    cover: { kind: 'logos', tools: ['appium', 'typescript'] },
    search: {
      icon: '📱',
      keywords: [
        'appium',
        'webdriverio',
        'wdio',
        'mobile',
        'android',
        'ios',
        'iphone',
        'typescript',
        'allure',
        'slack',
      ],
    },
  },
  {
    id: 'jolipas',
    kind: 'dev',
    url: 'https://jolipas-app.pages.dev/',
    linkLabel: { fr: 'Ouvrir le jeu', en: 'Open the game' },
    title: {
      fr: 'Jolipas : jeu éducatif pour les tout-petits',
      en: 'Jolipas: an educational game for toddlers',
    },
    status: { label: { fr: 'En ligne', en: 'Live' }, tone: 'live' },
    problem: {
      fr: 'Un jeu simple et sans publicité pour les tout-petits, sur tablette.',
      en: 'A simple, ad-free game for toddlers, on tablets.',
    },
    solution: {
      fr: 'Une PWA Vue : grandes cartes tactiles et espace parent protégé.',
      en: 'A Vue PWA: large touch cards and a protected parent area.',
    },
    result: {
      fr: 'En ligne, installable comme une application.',
      en: 'Live, and installable like an app.',
    },
    stack: ['vuejs', 'vite', 'pwa', 'cloudflare'],
    cover: {
      kind: 'image',
      src: '/projects/jolipas.webp',
      alt: {
        fr: "Écran d'accueil de Jolipas : « Choisis ton animal ! » et six cartes d'animaux.",
        en: 'Jolipas home screen: “Choisis ton animal !” (Pick your animal!) and six animal cards.',
      },
    },
    search: {
      icon: '🎨',
      keywords: [
        'jolipas',
        'jeu',
        'enfants',
        'educatif',
        'pwa',
        'vue',
        'vite',
        'cloudflare',
        'tablette',
      ],
    },
  },
  {
    id: 'equier',
    kind: 'dev',
    url: 'https://equier-momes.fr',
    linkLabel: { fr: 'Voir le site', en: 'Visit the site' },
    title: {
      fr: "Les Équier'Mômes : site d'une association de parents d'élèves",
      en: "Les Équier'Mômes: a parents' association website",
    },
    status: { label: { fr: 'En ligne', en: 'Live' }, tone: 'live' },
    problem: {
      fr: 'Une association doit réunir ses actions et ses bénévoles en un seul lieu.',
      en: 'An association needs its events and volunteers in one place.',
    },
    solution: {
      fr: 'Next.js et PostgreSQL : agenda, créneaux de bénévoles, espace des élus.',
      en: 'Next.js and PostgreSQL: calendar, volunteer slots, board members area.',
    },
    result: {
      fr: "En ligne pour l'école Equiernolles de Bétheny.",
      en: 'Live for the Equiernolles school in Bétheny.',
    },
    stack: ['nextjs', 'typescript', 'postgresql', 'resend', 'vercel'],
    cover: {
      kind: 'image',
      src: '/projects/equier.webp',
      alt: {
        fr: "Page d'accueil des Équier'Mômes : « L'APE, c'est avant tout une équipe de bénévoles ».",
        en: "Les Équier'Mômes home page: “L'APE, c'est avant tout une équipe de bénévoles” (the parents' association is first of all a team of volunteers).",
      },
    },
    search: {
      icon: '🏫',
      keywords: [
        'equier momes',
        'association',
        "parents d'eleves",
        'betheny',
        'benevoles',
        'nextjs',
        'react',
        'postgresql',
        'neon',
        'resend',
        'vercel',
      ],
    },
  },
  {
    id: 'sakos',
    kind: 'dev',
    url: 'https://sakos-inky.vercel.app',
    linkLabel: { fr: 'Voir le site', en: 'Visit the site' },
    title: {
      fr: 'SakOS : couteau suisse numérique',
      en: 'SakOS: a digital Swiss Army knife',
    },
    status: { label: { fr: 'En ligne', en: 'Live' }, tone: 'live' },
    problem: {
      fr: 'Éditer un PDF ou formater du JSON sans confier ses fichiers à un site tiers.',
      en: 'Edit a PDF or format JSON without handing your files to a third-party site.',
    },
    solution: {
      fr: '17 outils Next.js (PDF, images, texte, dev) qui tournent dans le navigateur.',
      en: '17 Next.js tools (PDF, images, text, dev) that run in the browser.',
    },
    result: {
      fr: 'En ligne, gratuit et sans compte : aucun fichier ne quitte la machine.',
      en: 'Live, free and without an account: no file leaves the computer.',
    },
    stack: ['nextjs', 'typescript', 'tailwindcss', 'vitest', 'vercel'],
    cover: {
      kind: 'image',
      src: '/projects/sakos.webp',
      alt: {
        fr: "Accueil de SakOS : le menu des outils par catégorie et les cartes de l'éditeur, de la division et de la fusion de PDF.",
        en: 'SakOS home page: the tools menu by category and the cards of the PDF editor, split and merge tools.',
      },
    },
    search: {
      icon: '🧰',
      keywords: [
        'sakos',
        'outils',
        'tools',
        'pdf',
        'json',
        'images',
        'local',
        'navigateur',
        'nextjs',
        'react',
        'vercel',
      ],
    },
  },
  {
    id: 'atlas-historique',
    kind: 'dev',
    url: 'https://atlas-historique.vercel.app',
    linkLabel: { fr: 'Voir le site', en: 'Visit the site' },
    title: {
      fr: 'Atlas historique : les civilisations sur une carte',
      en: 'Historical atlas: civilizations on a map',
    },
    status: { label: { fr: 'En ligne', en: 'Live' }, tone: 'live' },
    problem: {
      fr: "Suivre l'évolution des civilisations dans le temps et l'espace, sur une seule carte.",
      en: 'Follow how civilizations evolved through time and space, on a single map.',
    },
    solution: {
      fr: 'Six atlas (musulman, africain, européen…) : carte, frise et fiches en FR, EN et AR.',
      en: 'Six atlases (Muslim, African, European…): map, timeline and entries in FR, EN and AR.',
    },
    result: {
      fr: 'Atlas du monde musulman en ligne (250 dynasties, 900 personnages) ; cinq à venir.',
      en: 'The Muslim World atlas is live (250 dynasties, 900 figures); five more to come.',
    },
    stack: ['nextjs', 'typescript', 'postgresql', 'tailwindcss', 'vercel'],
    cover: {
      kind: 'image',
      src: '/projects/atlas-historique.webp',
      alt: {
        fr: "Portail de l'atlas historique : cartes de l'atlas mondial, du monde musulman et du monde africain.",
        en: 'The historical atlas portal: cards of the World, Muslim World and African World atlases.',
      },
    },
    search: {
      icon: '🗺️',
      keywords: [
        'atlas',
        'histoire',
        'history',
        'carte',
        'map',
        'civilisations',
        'dynasties',
        'monde musulman',
        'afrique',
        'europe',
        'asie',
        'ameriques',
        'frise',
        'nextjs',
        'postgis',
        'vercel',
      ],
    },
  },
  {
    id: 'formation-sdet',
    kind: 'video',
    url: '/formations',
    linkLabel: { fr: 'Suivre la formation', en: 'Take the course' },
    title: {
      fr: 'Formation gratuite : construire un framework de tests',
      en: 'Free course: build a test framework',
    },
    status: { label: { fr: `${playlist.length} vidéos`, en: `${playlist.length} videos` } },
    problem: {
      fr: 'Peu de ressources en français pour bâtir un framework de tests complet.',
      en: 'Few resources in French to build a complete test framework.',
    },
    solution: {
      fr: `${playlist.length} vidéos pas à pas, de l'environnement aux tests d'API.`,
      en: `${playlist.length} step-by-step videos, from the setup to API tests.`,
    },
    result: {
      fr: 'Gratuite sur YouTube, code source sur GitHub.',
      en: 'Free on YouTube, source code on GitHub.',
    },
    stack: ['java', 'selenium', 'cucumber'],
    cover: {
      kind: 'image',
      src: '/projects/formation-sdet.webp',
      alt: {
        fr: 'Vignette de la première vidéo : « Framework de tests automatisés 1, préparer son environnement ».',
        en: 'Thumbnail of the first video: “Framework de tests automatisés 1, préparer son environnement” (automated test framework 1, set up your environment).',
      },
    },
    search: {
      icon: '🎬',
      keywords: [
        'formation',
        'video',
        'youtube',
        'cours',
        'gratuit',
        'selenium',
        'cucumber',
        'bdd',
      ],
    },
  },
] as const satisfies readonly Project[];
