import "server-only";
import { SOCIAL_LINKS } from "@/content/site";
import type { getContent } from "@/content";
import { localePath } from "@/lib/i18n";
import { getArticles } from "@/lib/articles";
import { humanize } from "@/lib/utils";

export type SearchEntry = {
  group: string;
  title: string;
  subtitle?: string;
  url?: string;
  keywords?: string;
  icon: "page" | "section" | "article" | "project" | "work" | "link" | "content";
  external?: boolean;
  pinned?: boolean;
  /** Full text, used to search inside articles and projects. */
  text?: string;
};

const plain = (markdown: string) =>
  markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*`>|_-]+/g, " ").replace(/\s+/g, " ").trim();

export function getSearchEntries({ lang, ui, sections, projects, experiences }: ReturnType<typeof getContent>): SearchEntry[] {
  const articles = getArticles();
  const series = [...new Set(articles.flatMap(article => (article.series ? [article.series] : [])))];
  const to = (href: string) => localePath(lang, href);
  const group = (type: string) => (type === "core" ? ui.projects.core : ui.projects.side);

  return [
    { group: "pages", title: ui.nav.home, url: to("/"), icon: "page", pinned: true },
    { group: "pages", title: ui.articles.title, subtitle: ui.search.allArticles, url: to("/articles"), keywords: "blog posts writing", icon: "page", pinned: true },
    { group: "pages", title: ui.projects.title, subtitle: ui.search.built, url: to("/projects"), keywords: "portfolio work", icon: "page", pinned: true },
    ...series.map(name => ({ group: "pages", title: `${humanize(name)} ${ui.search.seriesSuffix}`, subtitle: ui.search.inOrder, url: to(`/articles?series=${name}`), icon: "page" as const })),
    ...sections.map(section => ({ group: "sections", title: section.title, subtitle: ui.search.home, url: to(`/#${section.id}`), keywords: section.keywords, icon: "section" as const, pinned: true })),
    { group: "sections", title: ui.projects.core, subtitle: ui.projects.title, url: to("/projects#built-to-last"), keywords: "core projects", icon: "section" },
    ...(projects.some(project => project.type === "side")
      ? [{ group: "sections", title: ui.projects.side, subtitle: ui.projects.title, url: to("/projects#side-hustles"), keywords: "side projects", icon: "section" as const }]
      : []),
    ...articles.map(article => ({ group: "articles", title: article.title, subtitle: humanize(article.category), url: to(`/articles/${article.id}`), keywords: [...article.tags, article.series ?? ""].join(" "), icon: "article" as const, text: plain(article.body) })),
    ...projects.map(project => ({ group: "projects", title: project.name, subtitle: group(project.type), url: to(`/projects/${project.id}`), keywords: project.technologies.join(" "), icon: "project" as const, text: plain([project.description, ...project.points, ...project.workedOn, ...project.learned].join(" ")) })),
    ...experiences.map(experience => ({ group: "experience", title: experience.company, subtitle: experience.positions[0]?.title, url: to("/#experience"), keywords: experience.positions.flatMap(position => [position.title, ...position.skills]).join(" "), icon: "work" as const })),
    ...SOCIAL_LINKS.map(link => ({ group: "links", title: link.name, url: link.url, keywords: "social contact", icon: "link" as const, external: true, pinned: true })),
  ];
}
