import type { Lang } from '../i18n/ui';

export interface Result {
  value: string;
  label: string;
}
export interface Shot {
  src: string;
  caption: string;
}
export interface ProjectLink {
  label: string;
  url: string;
}
export interface Project {
  slug: string;
  lang: Lang;
  title: string;
  tagline: string;
  summary: string;
  order: number;
  featured: boolean;
  cover: string;
  stack: string[];
  results: Result[];
  gallery: Shot[];
  links: ProjectLink[];
  Content: any;
}

// Chaque projet = un fichier  src/projects/<slug>.<fr|en>.md
const files = import.meta.glob('../projects/*.md', { eager: true }) as Record<string, any>;

const all: Project[] = Object.entries(files)
  .map(([path, mod]) => {
    const m = path.match(/([^/]+)\.(fr|en)\.md$/);
    if (!m) return null;
    const fm = mod.frontmatter ?? {};
    return {
      slug: m[1],
      lang: m[2] as Lang,
      title: fm.title ?? m[1],
      tagline: fm.tagline ?? '',
      summary: fm.summary ?? '',
      order: Number(fm.order ?? 99),
      featured: Boolean(fm.featured),
      cover: fm.cover ?? '',
      stack: fm.stack ?? [],
      results: fm.results ?? [],
      gallery: fm.gallery ?? [],
      links: fm.links ?? [],
      Content: mod.Content,
    } as Project;
  })
  .filter((p): p is Project => p !== null)
  .sort((a, b) => a.order - b.order);

export function getProjects(lang: Lang): Project[] {
  return all.filter((p) => p.lang === lang);
}

export function getProject(lang: Lang, slug: string): Project | undefined {
  return all.find((p) => p.lang === lang && p.slug === slug);
}

export function hasProject(lang: Lang, slug: string): boolean {
  return Boolean(getProject(lang, slug));
}
