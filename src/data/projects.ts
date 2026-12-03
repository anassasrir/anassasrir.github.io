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
    problem:
      'Montrer une suite de bout en bout maintenable sur une vraie application : la Real World App de Cypress, une application de paiement avec comptes bancaires.',
    solution:
      "Page Objects pour la connexion, les comptes et la navigation, commandes personnalisées et jeux de données. La CI GitHub Actions démarre l'application et sa base PostgreSQL, puis lance les tests.",
    result: 'Chaque push et chaque pull request sont validés de bout en bout avant la fusion.',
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
    problem:
      'Apprendre à construire un framework de tests complet, au-delà des exemples isolés des tutoriels.',
    solution:
      "Scénarios Gherkin avec Cucumber, Page Objects Selenium WebDriver, tests d'API avec RestAssured, données Excel et exécution ciblée par tags avec Maven.",
    result: `Le code source complet de ma formation vidéo gratuite (${playlist.length} vidéos), réutilisable comme base de projet.`,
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
    problem:
      "Un jeu Unity n'expose pas d'éléments d'interface : les sélecteurs Appium classiques n'y trouvent rien à cibler.",
    solution:
      "Un moteur C#/.NET au-dessus d'Appium, avec des stratégies d'interaction interchangeables : par coordonnées sur des zones d'écran cartographiées, par reconnaissance d'image ou de couleur, ou native pour les écrans classiques.",
    result: 'Un socle réutilisable pour automatiser des parcours de jeu sur Android et iOS.',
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
    problem:
      'Automatiser une application mobile sur Android et iOS sans écrire les tests deux fois.',
    solution:
      "Une configuration WebdriverIO commune, déclinée pour un appareil Android, un iPhone et le simulateur iOS ; Page Objects en TypeScript et nettoyage de l'application après chaque test.",
    result:
      'Chaque exécution produit des rapports Allure, JUnit et vidéo, et une notification Slack.',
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
    problem:
      'Proposer aux jeunes enfants un jeu simple et sans publicité, à utiliser sur tablette.',
    solution:
      'Une application web progressive en Vue et Vite : grandes cartes tactiles, un univers d’animaux et un espace parent protégé.',
    result:
      "En ligne sur Cloudflare Pages, installable sur l'écran d'accueil comme une application.",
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
    problem:
      "Une association a besoin d'un seul endroit pour présenter ses actions, recruter des bénévoles et gérer les inscriptions.",
    solution:
      'Un site Next.js et TypeScript : agenda des événements, inscription aux créneaux de bénévoles par stand, espace des élus protégé avec export Excel, e-mails de confirmation et base PostgreSQL.',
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
    problem:
      "Les ressources en français pour bâtir un framework de tests complet, de l'environnement à l'API, sont rares.",
    solution: `${playlist.length} vidéos pas à pas : environnement, Selenium WebDriver, Cucumber, Page Objects et tests d'API, avec un lecteur intégré au site.`,
    result: 'Gratuite sur YouTube, avec le code source complet sur GitHub.',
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
