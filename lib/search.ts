import "server-only";
import { EXPERIENCES, HOME_SECTIONS, PROFILE_LINKS, SOCIAL_LINKS } from "@/content/site";
import { PROJECTS } from "@/content/projects";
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
  /** Texto completo, usado na busca dentro de artigos e projetos. */
  text?: string;
};

const plain = (markdown: string) =>
  markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*`>|_-]+/g, " ").replace(/\s+/g, " ").trim();

export function getSearchEntries(): SearchEntry[] {
  const articles = getArticles();
  const series = [...new Set(articles.flatMap(article => (article.series ? [article.series] : [])))];
  const resume = PROFILE_LINKS.find(link => link.icon === "resume");

  return [
    { group: "pages", title: "Home", url: "/", icon: "page", pinned: true },
    { group: "pages", title: "Articles", subtitle: "all articles, series and categories", url: "/articles", keywords: "blog posts writing", icon: "page", pinned: true },
    { group: "pages", title: "Projects", subtitle: "things I built", url: "/projects", keywords: "portfolio work", icon: "page", pinned: true },
    ...series.map(name => ({ group: "pages", title: `${humanize(name)} series`, subtitle: "articles in reading order", url: `/articles?series=${name}`, icon: "page" as const })),
    ...HOME_SECTIONS.map(section => ({ group: "sections", title: section.title, subtitle: "home", url: `/#${section.id}`, keywords: section.keywords, icon: "section" as const, pinned: true })),
    { group: "sections", title: "Built to last", subtitle: "projects", url: "/projects#built-to-last", keywords: "core projects", icon: "section" },
    ...(PROJECTS.some(project => project.type === "side")
      ? [{ group: "sections", title: "Side hustles", subtitle: "projects", url: "/projects#side-hustles", keywords: "side projects", icon: "section" as const }]
      : []),
    ...articles.map(article => ({ group: "articles", title: article.title, subtitle: humanize(article.category), url: `/articles/${article.id}`, keywords: [...article.tags, article.series ?? ""].join(" "), icon: "article" as const, text: plain(article.body) })),
    ...PROJECTS.map(project => ({ group: "projects", title: project.name, subtitle: project.type === "core" ? "built to last" : "side hustle", url: `/projects/${project.id}`, keywords: project.technologies.join(" "), icon: "project" as const, text: plain([project.description, ...project.points, ...project.workedOn, ...project.learned].join(" ")) })),
    ...EXPERIENCES.map(experience => ({ group: "experience", title: experience.company, subtitle: experience.positions[0]?.title, url: "/#experience", keywords: experience.positions.flatMap(position => [position.title, ...position.skills]).join(" "), icon: "work" as const })),
    ...(resume && "href" in resume ? [{ group: "links", title: resume.title, url: resume.href, keywords: "cv pdf resume", icon: "link" as const, external: true, pinned: true }] : []),
    ...SOCIAL_LINKS.map(link => ({ group: "links", title: link.name, url: link.url, keywords: "social contact", icon: "link" as const, external: true, pinned: true })),
  ];
}
