import { expect, test } from '@playwright/test';
import { findSensitive, MASK, maskSensitive } from '../chat/src/sensitive';

// The guard of the chat against sensitive data, without a browser

test('every kind of sensitive data is found', () => {
  const samples: [string, string][] = [
    ['email', 'Écrire à jane.doe+cv@example.co.uk pour en savoir plus'],
    ['phone', 'Appeler le 06 12 34 56 78 en semaine'],
    ['phone', 'Call +33 6 12 34 56 78 today'],
    ['iban', 'IBAN FR76 3000 6000 0112 3456 7890 189'],
    ['uuid', 'key 6019276f-5de2-4fb7-9932-8f30d7f10d22'],
    ['api-key', 'sk-proj-abcdefghijklmnop1234'],
    ['api-key', 'ghp_abcdefghijklmnopqrstuvwxyz0123'],
    ['api-key', 'AKIAIOSFODNN7EXAMPLE'],
    ['api-key', '0x4AAAAAAAabcdefghijklmnopqrstuv'],
    ['jwt', 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N'],
    ['bearer', 'Authorization: Bearer abcdefghijklmnop.qrstuvwx'],
    ['credential', 'password=hunter2hunter2'],
    ['credential', 'mot de passe : S3cr3t!pass'],
    ['url-credentials', 'https://admin:s3cret@db.example.com/prod'],
    ['opaque-token', 'token aB3dE5fG7hJ9kL1mN3pQ5rS7tU9vW1xY3z'],
    ['opaque-token', 'commit 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b'],
  ];
  for (const [kind, text] of samples) {
    expect(
      findSensitive(text).map((match) => match.kind),
      text,
    ).toContain(kind);
  }
});

test('the figures and words of a career are not mistaken for sensitive data', () => {
  const prose = [
    'Bug Escape Rate de 69 % à 8 %, MTTR de 59 à 9,5 jours.',
    'Suite de tests de 6 à 8 h ramenée à quelques minutes, +30 % de maintenabilité.',
    'Période 07/2023 – 01/2026, 2 500+ défauts critiques évités, 30+ projets livrés.',
    'Migration de Vue 2 à Vue 3 et Tailwind CSS 4, Node 26, ISTQB® Certified Tester.',
    'Service Tokens machine-to-machine injectés par waitForNoLoadersAndNoBlur.',
    'Gestion chiffrée des secrets CI/CD avec Infisical et Cloudflare Zero Trust.',
    'https://github.com/anassasrir/cypress-tests et https://linkedin.com/in/anassasrir',
  ];
  for (const text of prose) expect(findSensitive(text), text).toEqual([]);
});

test('sensitive data in an answer is masked, the rest is kept', () => {
  expect(maskSensitive('Son e-mail est jane@example.com, appelez le 06 12 34 56 78.')).toBe(
    `Son e-mail est ${MASK}, appelez le ${MASK}.`,
  );
  expect(maskSensitive('Bug Escape Rate de 69 % à 8 %.')).toBe('Bug Escape Rate de 69 % à 8 %.');
});
