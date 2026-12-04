import { expect, test } from '@playwright/test';
import { smallTalk } from '../src/scripts/site/chat-format';

// Pure functions: no browser needed
const cases: [string, ReturnType<typeof smallTalk>][] = [
  ['bonjour', 'greeting'],
  ['Bonjour !', 'greeting'],
  ['Salut Anass', 'greeting'],
  ['hello there', 'greeting'],
  ['comment vas tu', 'wellbeing'],
  ['Comment vas-tu ?', 'wellbeing'],
  ['comment allez-vous ?', 'wellbeing'],
  ['ça va ?', 'wellbeing'],
  ['Bonjour, ça va ?', 'wellbeing'],
  ['salut ca va et toi', 'wellbeing'],
  ['How are you?', 'wellbeing'],
  ['hi, how’s it going?', 'wellbeing'],
  ['Qui es-tu ?', 'identity'],
  ['Que sais-tu faire ?', 'identity'],
  ['tu sers à quoi', 'identity'],
  ['Who are you?', 'identity'],
  ['What can you do?', 'identity'],
  ['aide', 'identity'],
  ['Merci beaucoup !', 'thanks'],
  ['ok merci', 'thanks'],
  ['Thank you so much', 'thanks'],
  ['Au revoir', 'bye'],
  ['bonne journée', 'bye'],
  ['Bye!', 'bye'],
];

const questions = [
  'Quelles formations propose-t-il ?',
  'Bonjour, où travaille-t-il ?',
  'Comment a-t-il réduit les tests instables ?',
  'Qui est Anass ?',
  'How did he build the quality cockpit?',
  'Hi, which test frameworks has he used?',
  'Merci, et ses projets personnels ?',
];

test('greetings, "how are you", "who are you", thanks and goodbyes are small talk', () => {
  for (const [text, kind] of cases) expect(smallTalk(text), text).toBe(kind);
});

test('questions about the site, even with a greeting, go to the Worker', () => {
  for (const text of questions) expect(smallTalk(text), text).toBeUndefined();
});
