import type { Lang } from '../i18n/ui';

// ============================================================
//  CERTIFICATS — pour en ajouter un :
//   1. mets l'image dans public/images/certs/ (WebP ou JPG, ~1400 px de large)
//   2. ajoute une entrée ci-dessous (la plus récente d'abord ou non : le tri est automatique)
// ============================================================

export interface Cert {
  image: string;
  issuer: string;
  date: string; // AAAA-MM-JJ
  title: Record<Lang, string>;
}

const base = '/images/certs/';

export const certificates: Cert[] = [
  {
    image: base + 'kaggle-intermediate-ml.webp',
    issuer: 'Kaggle',
    date: '2026-11-30',
    title: { fr: 'Intermediate Machine Learning', en: 'Intermediate Machine Learning' },
  },
  {
    image: base + 'kaggle-intro-ml.webp',
    issuer: 'Kaggle',
    date: '2026-11-25',
    title: { fr: 'Intro to Machine Learning', en: 'Intro to Machine Learning' },
  },
  {
    image: base + 'kaggle-python.webp',
    issuer: 'Kaggle',
    date: '2026-11-16',
    title: { fr: 'Python', en: 'Python' },
  },
  {
    image: base + 'heure-ia-principes-ia.webp',
    issuer: 'Heure IA',
    date: '2025-12-10',
    title: {
      fr: "Principes fondamentaux de l'Intelligence Artificielle",
      en: 'Fundamental Principles of Artificial Intelligence',
    },
  },
  {
    image: base + 'sololearn-prompt-engineering.webp',
    issuer: 'SoloLearn',
    date: '2025-09-20',
    title: { fr: 'Prompt Engineering', en: 'Prompt Engineering' },
  },
  {
    image: base + 'sololearn-intro-llms.webp',
    issuer: 'SoloLearn',
    date: '2025-09-17',
    title: { fr: 'Introduction to LLMs', en: 'Introduction to LLMs' },
  },
  {
    image: base + 'sololearn-css.webp',
    issuer: 'SoloLearn',
    date: '2023-12-24',
    title: { fr: 'Introduction to CSS', en: 'Introduction to CSS' },
  },
  {
    image: base + 'sololearn-html.webp',
    issuer: 'SoloLearn',
    date: '2023-11-30',
    title: { fr: 'Introduction to HTML', en: 'Introduction to HTML' },
  },
  {
    image: base + 'sololearn-python.webp',
    issuer: 'SoloLearn',
    date: '2023-11-02',
    title: { fr: 'Introduction à Python', en: 'Introduction to Python' },
  },
  {
    image: base + 'kaggle-intro-programming.webp',
    issuer: 'Kaggle',
    date: '2023-10-30',
    title: { fr: 'Intro to Programming', en: 'Intro to Programming' },
  },
];

export function getCertificates(lang: Lang) {
  const fmt = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return [...certificates]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((c) => ({
      image: c.image,
      issuer: c.issuer,
      title: c.title[lang],
      dateLabel: fmt.format(new Date(c.date + 'T00:00:00Z')),
    }));
}
