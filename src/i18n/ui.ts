import type { Locale } from './index';

/** Texts of the shared interface, rendered at build time. French is the reference shape */
const fr = {
  header: {
    home: 'Anass Asrir, accueil',
    navigation: 'Navigation principale',
    links: {
      about: 'Parcours',
      projects: 'Projets',
      formations: 'Formations',
      blog: 'Blog',
    },
    qr: 'QR Code du portfolio',
    search: 'Recherche',
    searchShortcut: 'Recherche (Ctrl K)',
    searchShortcutMac: 'Recherche (⌘K)',
    language: 'Langue',
    switchLanguage: 'Read this page in English',
  },
  contact: {
    title: 'Envoyer un message',
    subtitle: 'Une opportunité, un projet ou une question ? Écrivez-moi directement.',
    close: 'Fermer la fenêtre',
    name: 'Votre Nom / Société',
    namePlaceholder: 'Ex: Thomas Laurent',
    email: 'Votre Adresse Email',
    emailPlaceholder: 'Ex: thomas@entreprise.com',
    subject: 'Objet du message',
    subjectPlaceholder: 'Ex: Mission SDET, Collaboration, Question tech...',
    message: 'Votre Message',
    messagePlaceholder: 'Décrivez votre besoin, votre projet ou votre question...',
    cancel: 'Annuler',
    send: 'Envoyer le message',
    sentTitle: 'Message envoyé avec succès !',
    sentText:
      'Merci pour votre message. Je vous répondrai dans les plus brefs délais sur votre adresse email.',
    sentClose: 'Fermer',
  },
  qr: {
    title: 'Partager le Portfolio',
    close: 'Fermer',
    image: 'QR Code Portfolio',
    hint: "Scannez avec l'appareil photo de votre smartphone pour ouvrir le portfolio instantanément.",
    copy: 'Copier le lien',
    download: 'Télécharger QR (PNG)',
  },
  palette: {
    label: 'Palette de commande',
    placeholder: 'Rechercher une page, un projet ou une action...',
    navigate: 'Navigation : flèches ↑ / ↓',
    select: 'Sélectionner',
    close: 'Fermer',
  },
  cv: {
    title: 'Télécharger mon CV (Français & Anglais)',
    label: 'Télécharger mon CV',
    shortLabel: 'Mon CV',
    menu: 'Choisir la langue du CV',
    menuTitle: 'Sélectionner la version (PDF)',
  },
  home: {
    title: 'Anass Asrir — Head of QA & SDET Architect',
    description:
      'Head of QA & SDET Architect : stratégie qualité, automatisation des tests et CI/CD pour livrer plus vite sans régressions.',
    portrait: 'Portrait de',
    contact: 'Me contacter',
    sections: 'Sections du site',
  },
  rss: "Blog d'Anass Asrir",
};

export type UiText = typeof fr;

const en: UiText = {
  header: {
    home: 'Anass Asrir, home',
    navigation: 'Main navigation',
    links: {
      about: 'Career',
      projects: 'Projects',
      formations: 'Courses',
      blog: 'Blog',
    },
    qr: 'Portfolio QR code',
    search: 'Search',
    searchShortcut: 'Search (Ctrl K)',
    searchShortcutMac: 'Search (⌘K)',
    language: 'Language',
    switchLanguage: 'Lire cette page en français',
  },
  contact: {
    title: 'Send a message',
    subtitle: 'An opportunity, a project or a question? Write to me directly.',
    close: 'Close the window',
    name: 'Your Name / Company',
    namePlaceholder: 'e.g. Jane Smith',
    email: 'Your Email Address',
    emailPlaceholder: 'e.g. jane@company.com',
    subject: 'Subject',
    subjectPlaceholder: 'e.g. SDET contract, Collaboration, Tech question...',
    message: 'Your Message',
    messagePlaceholder: 'Describe your need, your project or your question...',
    cancel: 'Cancel',
    send: 'Send message',
    sentTitle: 'Message sent!',
    sentText: 'Thank you for your message. I will get back to you by email as soon as possible.',
    sentClose: 'Close',
  },
  qr: {
    title: 'Share the Portfolio',
    close: 'Close',
    image: 'Portfolio QR code',
    hint: "Scan it with your smartphone's camera to open the portfolio instantly.",
    copy: 'Copy link',
    download: 'Download QR (PNG)',
  },
  palette: {
    label: 'Command palette',
    placeholder: 'Search for a page, a project or an action...',
    navigate: 'Navigate: arrows ↑ / ↓',
    select: 'Select',
    close: 'Close',
  },
  cv: {
    title: 'Download my resume (French & English)',
    label: 'Download my resume',
    shortLabel: 'My resume',
    menu: 'Choose the resume language',
    menuTitle: 'Select a version (PDF)',
  },
  home: {
    title: 'Anass Asrir — Head of QA & SDET Architect',
    description:
      'Head of QA & SDET Architect: quality strategy, test automation and CI/CD to ship faster without regressions.',
    portrait: 'Portrait of',
    contact: 'Contact me',
    sections: 'Site sections',
  },
  rss: "Anass Asrir's blog",
};

export const ui: Record<Locale, UiText> = { fr, en };
