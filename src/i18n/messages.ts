import { documentLocale, type Locale } from './index';

/** Texts written by the scripts in the browser, in the language of the page */
const fr = {
  contact: {
    nameError: 'Veuillez indiquer votre nom ou société.',
    emailError: 'Veuillez entrer une adresse email valide.',
    messageError: 'Veuillez saisir votre message (min. 5 caractères).',
    sending: 'Envoi en cours...',
    send: 'Envoyer le message',
    defaultSubject: 'Nouveau message portfolio',
    serviceError: (status: number) => `Erreur Web3Forms (code ${status})`,
    networkError: "Erreur de connexion lors de l'envoi du message.",
    failed: "Échec d'envoi :",
    from: 'De :',
    mailto: "Cliquez ici pour l'envoyer directement via votre messagerie",
  },
  chat: {
    thinking: 'Recherche dans le site…',
    greeting:
      'Bonjour ! Posez-moi une question sur le parcours, les projets ou les formations d’Anass.',
    wellbeing:
      'Très bien, merci ! Je suis là pour répondre à vos questions sur le parcours, les projets et les formations d’Anass.',
    identity:
      'Je suis le chat de ce site : je réponds à partir de son contenu (parcours, projets, formations, articles) et je cite mes sources. Essayez par exemple « Quel est le poste actuel d’Anass ? ».',
    thanks: 'Avec plaisir ! Une autre question ?',
    bye: 'Au revoir, et merci de votre visite !',
    sources: 'Sources',
    unknown:
      'Je ne trouve pas cette information sur le site. Anass pourra vous répondre directement.',
    refused:
      'Je ne peux pas répondre à cette question : je réponds seulement sur le parcours, les projets et les formations d’Anass, sans donnée personnelle.',
    limit:
      'Trop de questions pour le moment. Réessayez dans un instant, ou écrivez directement à Anass.',
    error:
      'Le chat ne répond pas pour l’instant. Réessayez plus tard, ou écrivez directement à Anass.',
    contact: 'Écrire à Anass',
    contactSubject: 'Question depuis le chat du site',
    contactMessage: (question: string) =>
      `Bonjour Anass,\n\nJ’ai posé cette question au chat du site : « ${question} »\n\n`,
  },
  palette: {
    noResult: 'Aucun résultat pour ',
    suggestions: ['critiques', 'youtube', 'capgemini', 'cypress', 'experience'],
  },
  qr: {
    copied: 'Lien du portfolio copié dans le presse-papier !',
  },
  game: {
    soundOff: 'Couper le son',
    soundOn: 'Activer le son',
    allCaptured: "🏆 Impressionnant ! Vous avez exploré toutes les stacks techniques d'Anass !",
    reset: 'Arène réinitialisée. Prêt pour la chasse aux stacks !',
  },
  course: {
    playing: '▶ EN LECTURE',
  },
  article: {
    copy: 'Copier',
    copied: 'Copié !',
    linkCopied: 'Lien de l’article copié',
  },
};

type Messages = typeof fr;

const en: Messages = {
  contact: {
    nameError: 'Please enter your name or company.',
    emailError: 'Please enter a valid email address.',
    messageError: 'Please write your message (5 characters min.).',
    sending: 'Sending...',
    send: 'Send message',
    defaultSubject: 'New portfolio message',
    serviceError: (status: number) => `Web3Forms error (code ${status})`,
    networkError: 'Connection error while sending the message.',
    failed: 'Sending failed:',
    from: 'From:',
    mailto: 'Click here to send it from your own email application',
  },
  chat: {
    thinking: 'Searching the site…',
    greeting: 'Hello! Ask me about Anass’s career, projects or courses.',
    wellbeing:
      'Very well, thank you! I’m here to answer your questions about Anass’s career, projects and courses.',
    identity:
      'I’m the chat of this site: I answer from its content (career, projects, courses, articles) and cite my sources. Try for example “What is Anass’s current role?”.',
    thanks: 'You’re welcome! Any other question?',
    bye: 'Goodbye, and thanks for visiting!',
    sources: 'Sources',
    unknown: 'I can’t find this on the site. Anass can answer you directly.',
    refused:
      'I can’t answer this question: I only answer about Anass’s career, projects and courses, without personal data.',
    limit: 'Too many questions for now. Try again in a moment, or write to Anass directly.',
    error: 'The chat is not answering right now. Try again later, or write to Anass directly.',
    contact: 'Write to Anass',
    contactSubject: 'Question from the site chat',
    contactMessage: (question: string) =>
      `Hello Anass,\n\nI asked the site chat: "${question}"\n\n`,
  },
  palette: {
    noResult: 'No results for ',
    suggestions: ['flaky', 'youtube', 'capgemini', 'cypress', 'dora'],
  },
  qr: {
    copied: 'Portfolio link copied to the clipboard!',
  },
  game: {
    soundOff: 'Mute sound',
    soundOn: 'Turn sound on',
    allCaptured: "🏆 Impressive! You've explored all of Anass's tech stacks!",
    reset: 'Arena reset. Ready to hunt the stacks!',
  },
  course: {
    playing: '▶ NOW PLAYING',
  },
  article: {
    copy: 'Copy',
    copied: 'Copied!',
    linkCopied: 'Article link copied',
  },
};

const messages: Record<Locale, Messages> = { fr, en };

/** Messages in the language of the current page */
export const pageMessages = () => messages[documentLocale()];
