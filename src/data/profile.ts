/** Identity and contact details shared by every page */
export const profile = {
  name: 'Anass Asrir',
  title: 'Head of QA & SDET Architect',
  subtitle: 'Test Automation · Shift-Left · CI/CD',
  /** First job (Capgemini, August 2016): drives the "years of experience" counters */
  careerStartDate: "2016-08-01",
  email: "asrir.anass@hotmail.fr",
  /** Web3Forms access key: public by design (it only allows sending to this inbox) */
  web3formsKey: "6019276f-5de2-4fb7-9932-8f30d7f10d22",
  socials: {
    linkedin: "https://linkedin.com/in/anassasrir",
    github: "https://github.com/anassasrir",
  },
  cv: {
    fr: "CV_ANASS_ASRIR.pdf",
    en: "RESUME_ANASS_ASRIR.pdf",
  },
} as const;
