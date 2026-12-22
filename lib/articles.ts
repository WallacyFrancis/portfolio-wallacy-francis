import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import MarkdownIt from "markdown-it";
import { createHighlighter, type Highlighter } from "shiki";

export type ArticleMeta = {
  id: string;
  title: string;
  description: string;
  published: number;
  category: string;
  series?: string;
  tags: string[];
  image?: string;
  readTime: string;
};

export type Article = ArticleMeta & { body: string };
export type Heading = { slug: string; text: string; depth: number };

const DIR = path.join(process.cwd(), "content/articles");

export function getArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter(file => file.endsWith(".md"))
    .map(file => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        id: file.replace(/\.md$/, ""),
        title: String(data.title),
        description: String(data.description),
        published: new Date(data.pubDatetime).getTime(),
        category: String(data.category),
        series: data.series ? String(data.series) : undefined,
        tags: (data.tags ?? []) as string[],
        image: data.image ? String(data.image) : undefined,
        draft: Boolean(data.draft),
        readTime: `${Math.max(1, Math.ceil(words / 200))} min read`,
        body: content,
      };
    })
    .filter(article => !article.draft)
    .sort((a, b) => b.published - a.published);
}

export const toMeta = ({ body: _body, ...meta }: Article): ArticleMeta => meta;

const LANGS = ["ts", "tsx", "js", "jsx", "json", "bash", "python", "java", "sql", "go", "yaml", "html", "css"];
let highlighter: Promise<Highlighter> | undefined;

const COPY_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

const slugify = (text: string) =>
  text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-");

export async function renderArticle(body: string) {
  highlighter ??= createHighlighter({ themes: ["github-light", "github-dark"], langs: LANGS });
  const shiki = await highlighter;
  const md = new MarkdownIt({ html: true });
  const headings: Heading[] = [];
  const seen = new Map<string, number>();

  md.core.ruler.push("heading_ids", state => {
    state.tokens.forEach((token, index) => {
      if (token.type !== "heading_open") return;
      const text = (state.tokens[index + 1].children ?? []).map(child => child.content).join("");
      const base = slugify(text);
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const slug = count ? `${base}-${count}` : base;
      token.attrSet("id", slug);
      headings.push({ slug, text, depth: Number(token.tag.slice(1)) });
    });
  });

  md.renderer.rules.fence = (tokens, index) => {
    const token = tokens[index];
    const lang = token.info.trim().split(/\s+/)[0];
    const code = shiki.codeToHtml(token.content.replace(/\n$/, ""), {
      lang: LANGS.includes(lang) ? lang : "text",
      themes: { light: "github-light", dark: "github-dark" },
    });
    const label = md.utils.escapeHtml(lang || "text");
    return `<div class="code-block"><div class="code-block-bar"><span>${label}</span><button type="button" class="copy-code" aria-label="Copy code" data-tooltip="Copy code" data-tooltip-align="end">${COPY_ICON}</button></div>${code}</div>`;
  };

  return { html: md.render(body), headings };
}
