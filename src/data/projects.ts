import { playlist } from './formations';
import type { ToolId } from './tools';
import type { SearchText } from './types';

export type ProjectKind = 'qa' | 'dev' | 'video';

/** Picture at the top of a card: a screenshot, or an excerpt of the project's own code */
export type ProjectCover =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'code'; file: string; lang: 'js' | 'ts' | 'gherkin' | 'csharp'; code: string };

export interface Project {
  id: string;
  kind: ProjectKind;
  /** External link, or a page of the site */
  url: string;
  /** Text of the link at the bottom of the card */
  linkLabel: string;
  title: string;
  status: { label: string; tone?: 'live' };
  /** The need, what was built, and what it brings */
  problem: string;
  solution: string;
  result: string;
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
    title: 'Automatisation des tests',
    intro: 'Des frameworks complets, du web au mobile, prêts à tourner en intégration continue.',
  },
  {
    kind: 'dev',
    title: 'Applications web',
    intro: 'Des sites en production, conçus et développés de bout en bout.',
  },
  {
    kind: 'video',
    title: 'Formation',
    intro: 'Transmettre la méthode : une formation vidéo gratuite, en français.',
  },
] as const satisfies readonly { kind: ProjectKind; title: string; intro: string }[];

export const projects = [
  {
    id: 'cypress',
    kind: 'qa',
    url: 'https://github.com/anassasrir/cypress-tests',
    linkLabel: 'Voir le code',
    title: "Tests E2E Cypress d'une application bancaire",
    status: { label: 'Open source' },
    problem: "Prouver qu'une suite E2E reste maintenable sur une vraie application bancaire.",
    solution: 'Page Objects, commandes Cypress et CI GitHub Actions avec PostgreSQL.',
    result: 'Chaque pull request est validée de bout en bout avant la fusion.',
    stack: ['cypress', 'javascript', 'githubactions', 'postgresql'],
    cover: {
      kind: 'code',
      file: 'cypress/tests/ui/auth.spec.js',
      lang: 'js',
      code: `it("should display error on invalid login", () => {
  LoginPage.login("invalidUser", "wrongPassword");
  cy.get(LoginPage.errorMessageContainer)
    .should("be.visible")
    .and("contain", "Username or password is invalid");
});`,
    },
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
    linkLabel: 'Voir le code',
    title: 'Framework BDD Selenium, Cucumber et Java',
    status: { label: 'Open source' },
    problem: 'Aller au-delà des exemples isolés des tutoriels.',
    solution: "BDD avec Cucumber, Page Objects Selenium et tests d'API RestAssured.",
    result: `Le code complet de ma formation vidéo (${playlist.length} vidéos).`,
    stack: ['java', 'selenium', 'cucumber'],
    cover: {
      kind: 'code',
      file: 'features/the-internet/AddRemoveElements.feature',
      lang: 'gherkin',
      code: `Feature: Add/Remove Elements

  Background:
    Given user lands on the The Internet Herokuapp application
    And user opens the "Add/Remove Elements" page

  Scenario: Add one element
    When user clicks once the button Add Element
    Then one new element is added on the page`,
    },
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
    linkLabel: 'Voir le code',
    title: 'GEMAT : tests mobiles de jeux Unity',
    status: { label: 'Open source' },
    problem: "Un jeu Unity n'expose aucun élément qu'Appium puisse cibler.",
    solution: 'Interactions par coordonnées, image ou couleur, en C#/.NET sur Appium.',
    result: 'Des parcours de jeu automatisés sur Android et iOS.',
    stack: ['csharp', 'dotnet', 'appium'],
    cover: {
      kind: 'code',
      file: 'GEMAT.Core/Interactions/CoordinateInteraction.cs',
      lang: 'csharp',
      code: `public void Tap(Coordinate coordinate, int waitAfterMs = 500)
{
    var actions = new Actions(_driver);
    actions.MoveToLocation(coordinate.X, coordinate.Y)
           .Click()
           .Perform();
    Thread.Sleep(waitAfterMs);
}`,
    },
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
    linkLabel: 'Voir le code',
    title: 'Tests mobiles Appium et WebdriverIO',
    status: { label: 'Open source' },
    problem: 'Tester une app mobile sur Android et iOS sans écrire les tests deux fois.',
    solution: 'Une configuration WebdriverIO commune et des Page Objects TypeScript.',
    result: 'Rapports Allure, JUnit et vidéo, avec notification Slack.',
    stack: ['appium', 'webdriverio', 'typescript'],
    cover: {
      kind: 'code',
      file: 'test/smoke.test.ts',
      lang: 'ts',
      code: `describe("A. Detailed Privacy Consent Verification and Acceptance", () => {
  it('should launch the app, verify all consent content, and then click "Accept"', async () => {
    await PrivacyPage.verifyPrivacyPopupContent();
    await PrivacyPage.clickAccept();
  });
});`,
    },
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
    linkLabel: 'Ouvrir le jeu',
    title: 'Jolipas : jeu éducatif pour les tout-petits',
    status: { label: 'En ligne', tone: 'live' },
    problem: 'Un jeu simple et sans publicité pour les tout-petits, sur tablette.',
    solution: 'Une PWA Vue : grandes cartes tactiles et espace parent protégé.',
    result: 'En ligne, installable comme une application.',
    stack: ['vuejs', 'vite', 'pwa', 'cloudflare'],
    cover: {
      kind: 'image',
      src: '/projects/jolipas.webp',
      alt: "Écran d'accueil de Jolipas : « Choisis ton animal ! » et six cartes d'animaux.",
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
    linkLabel: 'Voir le site',
    title: "Les Équier'Mômes : site d'une association de parents d'élèves",
    status: { label: 'En ligne', tone: 'live' },
    problem: 'Une association doit réunir ses actions et ses bénévoles en un seul lieu.',
    solution: 'Next.js et PostgreSQL : agenda, créneaux de bénévoles, espace des élus.',
    result: "En ligne pour l'école Equiernolles de Bétheny.",
    stack: ['nextjs', 'typescript', 'postgresql', 'resend', 'vercel'],
    cover: {
      kind: 'image',
      src: '/projects/equier.webp',
      alt: "Page d'accueil des Équier'Mômes : « L'APE, c'est avant tout une équipe de bénévoles ».",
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
    id: 'formation-sdet',
    kind: 'video',
    url: '/formations',
    linkLabel: 'Suivre la formation',
    title: 'Formation gratuite : construire un framework de tests',
    status: { label: `${playlist.length} vidéos` },
    problem: 'Peu de ressources en français pour bâtir un framework de tests complet.',
    solution: `${playlist.length} vidéos pas à pas, de l'environnement aux tests d'API.`,
    result: 'Gratuite sur YouTube, code source sur GitHub.',
    stack: ['java', 'selenium', 'cucumber'],
    cover: {
      kind: 'image',
      src: '/projects/formation-sdet.webp',
      alt: 'Vignette de la première vidéo : « Framework de tests automatisés 1, préparer son environnement ».',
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
