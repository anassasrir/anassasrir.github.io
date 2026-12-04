/**
 * The chat's corpus: what the site says, as plain text passages with their page.
 * Built from an allow list of fields: no e-mail address, form key, CV file, activity export or code.
 */
import { certifications, keyFigures, skillFamilies } from '../../src/data/about';
import { experiences, monthYear } from '../../src/data/experiences';
import { courses, playlist, playlistTotal, syllabus } from '../../src/data/formations';
import { pitch, sectionLinks } from '../../src/data/home';
import { profile } from '../../src/data/profile';
import { projectCategories, projects } from '../../src/data/projects';
import { stacks } from '../../src/data/stacks';
import { tools } from '../../src/data/tools';
import { localizePath } from '../../src/i18n';
import type { ChatLang, Chunk } from '../src/types';
import { parseArticle } from './mdx';
import { anonymize } from './third-parties';

/** An article file: its slug and MDX source */
export interface ArticleSource {
  slug: string;
  source: string;
}

/** Passages longer than this are split, so that each one stays on one idea */
export const MAX_WORDS = 400;

const words = {
  fr: {
    profile: 'Profil',
    since: 'depuis',
    current: 'poste actuel',
    achievements: 'Réalisations',
    keyFigures: 'Chiffres clés',
    certifications: 'Certifications et pratiques',
    skills: 'Compétences et outils',
    problem: 'Problème',
    solution: 'Solution',
    result: 'Résultat',
    stack: 'Stack',
    link: 'Lien',
    status: 'Statut',
    course: 'Formation',
    syllabus: 'Programme de la formation',
    videos: 'Vidéos de la formation',
    duration: 'Durée totale',
    uses: 'Utilisations',
    contact: 'Contact et CV',
    site: 'Le site',
    intro: 'Introduction',
    yearsValue: 'depuis 2016',
    colon: ' : ',
    videoCount: 'vidéos',
  },
  en: {
    profile: 'Profile',
    since: 'since',
    current: 'current role',
    achievements: 'Achievements',
    keyFigures: 'Key figures',
    certifications: 'Certifications and practices',
    skills: 'Skills and tools',
    problem: 'Problem',
    solution: 'Solution',
    result: 'Result',
    stack: 'Stack',
    link: 'Link',
    status: 'Status',
    course: 'Course',
    syllabus: 'Course syllabus',
    videos: 'Course videos',
    duration: 'Total length',
    uses: 'Uses',
    contact: 'Contact and resume',
    site: 'The site',
    intro: 'Introduction',
    yearsValue: 'since 2016',
    colon: ': ',
    videoCount: 'videos',
  },
} as const satisfies Record<ChatLang, Record<string, string>>;

/** Fixed texts that only exist for the chat: how to reach Anass, and what the site holds */
const fixed = {
  fr: {
    contact: `Pour contacter Anass Asrir, le plus simple est le formulaire de contact du site (bouton « Me contacter » sur l'accueil). Il est aussi sur LinkedIn (${profile.socials.linkedin}) et GitHub (${profile.socials.github}). Son CV se télécharge depuis l'accueil, en français et en anglais.`,
    site: "Le site présente le parcours d'Anass Asrir (postes, chiffres clés, compétences), ses projets personnels, sa formation vidéo gratuite et son blog. Il existe en français et en anglais. Catch My Stack est un mini-jeu qui présente les technologies qu'il utilise.",
  },
  en: {
    contact: `The easiest way to reach Anass Asrir is the contact form of the site (the "Contact me" button on the home page). He is also on LinkedIn (${profile.socials.linkedin}) and GitHub (${profile.socials.github}). His resume can be downloaded from the home page, in French and in English.`,
    site: "The site presents Anass Asrir's career (roles, key figures, skills), his side projects, his free video course and his blog. It exists in French and in English. Catch My Stack is a mini-game that presents the technologies he uses.",
  },
} as const satisfies Record<ChatLang, Record<string, string>>;

/** Data texts mark bold with **…** and code with `…` */
const plain = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');

const lines = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n');

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Paragraphs packed into passages of at most `limit` words; a longer paragraph (a table) is packed line by line */
function pack(text: string, limit = MAX_WORDS) {
  const blocks = text
    .split(/\n\s*\n/)
    .flatMap((paragraph) => (wordCount(paragraph) > limit ? paragraph.split('\n') : [paragraph]));
  const parts: string[] = [];
  let current = '';
  for (const paragraph of blocks) {
    const next = current ? `${current}\n\n${paragraph}` : paragraph;
    if (current && wordCount(next) > limit) {
      parts.push(current);
      current = paragraph;
    } else current = next;
  }
  if (current) parts.push(current);
  return parts;
}

function dataChunks(lang: ChatLang): Omit<Chunk, 'lang'>[] {
  const w = words[lang];
  const page = (path: string) => localizePath(path, lang);
  const chunks: Omit<Chunk, 'lang'>[] = [];

  chunks.push({
    id: 'profile',
    url: page('/'),
    title: `${profile.name} — ${w.profile}`,
    text: lines(`${profile.name}${w.colon}${profile.title} (${profile.subtitle}).`, pitch[lang]),
  });
  chunks.push({ id: 'contact', url: page('/'), title: w.contact, text: fixed[lang].contact });
  chunks.push({
    id: 'site',
    url: page('/'),
    title: w.site,
    text: lines(
      fixed[lang].site,
      ...sectionLinks.map(
        ({ href, label, title }) => `- ${label[lang]} (${page(href)})${w.colon}${title[lang]}`,
      ),
    ),
  });

  for (const job of experiences) {
    const end = 'end' in job ? monthYear(job.end) : undefined;
    const period = end
      ? `${monthYear(job.start)} – ${end}`
      : `${w.since} ${monthYear(job.start)} (${w.current})`;
    chunks.push({
      id: `experience-${job.id}`,
      url: page(`/about#${job.id}`),
      title: `${job.company} — ${job.role[lang]}`,
      text: lines(
        `${job.role[lang]}, ${job.company}, ${period}.`,
        `${w.achievements}${w.colon.trimEnd()}`,
        ...job.bullets[lang].map((bullet) => `- ${plain(bullet)}`),
      ),
    });
  }

  chunks.push({
    id: 'key-figures',
    url: page('/about'),
    title: w.keyFigures,
    text: lines(
      ...keyFigures.map(
        ({ value, label, description }) =>
          `- ${label[lang]}${w.colon}${value === 'years' ? w.yearsValue : value} — ${description[lang]}`,
      ),
      `${w.certifications}${w.colon}${certifications.join(', ')}.`,
    ),
  });
  chunks.push({
    id: 'skills',
    url: page('/about'),
    title: w.skills,
    text: lines(
      ...skillFamilies.map(
        ({ name, description, tools: names }) =>
          `- ${name[lang]}${w.colon}${description[lang]} (${names.join(', ')})`,
      ),
    ),
  });

  for (const project of projects) {
    const category = projectCategories.find(({ kind }) => kind === project.kind);
    const link = project.url.startsWith('/') ? page(project.url) : project.url;
    chunks.push({
      id: `project-${project.id}`,
      url: page('/projects'),
      title: project.title[lang],
      text: lines(
        `${project.title[lang]} (${category?.title[lang]}, ${w.status.toLowerCase()}${w.colon}${project.status.label[lang]}).`,
        `${w.problem}${w.colon}${project.problem[lang]}`,
        `${w.solution}${w.colon}${project.solution[lang]}`,
        `${w.result}${w.colon}${project.result[lang]}`,
        `${w.stack}${w.colon}${project.stack.map((id) => tools[id].name).join(', ')}.`,
        `${w.link}${w.colon}${link}`,
      ),
    });
  }

  for (const [index, course] of courses.entries()) {
    chunks.push({
      id: `course-${index + 1}`,
      url: page('/formations'),
      title: `${w.course} — ${course.title[lang]}`,
      text: lines(
        `${course.title[lang]}${w.colon}${course.subtitle[lang]} (${course.status.label[lang]}).`,
        course.description[lang],
        `${course.tags.join(', ')}.`,
        index === 0 &&
          `${w.duration}${w.colon}${playlistTotal(playlist)}, ${playlist.length} ${w.videoCount}.`,
      ),
    });
  }
  chunks.push({
    id: 'course-syllabus',
    url: page('/formations'),
    title: w.syllabus,
    text: lines(
      ...syllabus.map(
        ({ title, description }) => `- ${plain(title[lang])}${w.colon}${plain(description[lang])}`,
      ),
    ),
  });
  const videoLines = playlist.map(
    ({ shortTitle, duration, description }) =>
      `- ${shortTitle[lang]} (${duration})${w.colon}${description[lang]}`,
  );
  for (const [index, text] of pack(videoLines.join('\n\n')).entries()) {
    chunks.push({
      id: `course-videos-${index + 1}`,
      url: page('/formations'),
      title: w.videos,
      text,
    });
  }

  for (const stack of stacks) {
    chunks.push({
      id: `stack-${stack.id}`,
      url: page('/catch-my-stack'),
      title: stack.name,
      text: lines(
        `${stack.name} (${stack.category[lang]})${w.colon}${stack.timing[lang]}. ${stack.role[lang]}.`,
        `${w.uses}${w.colon.trimEnd()}`,
        ...stack.experiences.map(
          ({ label, metric }) => `- ${label[lang]}${w.colon}${metric[lang]}`,
        ),
      ),
    });
  }
  return chunks;
}

function articleChunks(lang: ChatLang, articles: readonly ArticleSource[]): Omit<Chunk, 'lang'>[] {
  const chunks: Omit<Chunk, 'lang'>[] = [];
  for (const { slug, source } of articles) {
    const article = parseArticle(source, lang);
    if (article.draft) continue;
    let part = 0;
    for (const section of article.sections) {
      const heading = section.heading ?? words[lang].intro;
      const intro = section.heading ? '' : `${article.description}\n\n`;
      for (const text of pack(intro + section.text, MAX_WORDS - wordCount(heading))) {
        part += 1;
        chunks.push({
          id: `article-${slug}-${part}`,
          url: localizePath(`/blog/${slug}`, lang),
          title: `${article.title} — ${heading}`,
          text: `${heading}\n\n${text}`,
        });
      }
    }
  }
  return chunks;
}

/** The corpus of one language, people other than Anass anonymized */
export function buildCorpus(lang: ChatLang, articles: readonly ArticleSource[]): Chunk[] {
  return [...dataChunks(lang), ...articleChunks(lang, articles)].map((chunk) => ({
    id: chunk.id,
    lang,
    url: chunk.url,
    title: anonymize(chunk.title, lang),
    text: anonymize(chunk.text, lang),
  }));
}
