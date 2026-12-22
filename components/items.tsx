import Link from "next/link";
import { FolderCode, NotebookPen } from "lucide-react";
import { Badge, ListThumbnail } from "@/components/ui";
import { markdownToHtml } from "@/lib/markdown";
import type { ArticleMeta } from "@/lib/articles";
import type { Project } from "@/content/projects";
import { DATE_LOCALE, localePath, type Locale } from "@/lib/i18n";

const formatDate = (lang: Locale, time: number) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(time);

const rowClass = "group flex cursor-pointer items-center border-t transition-colors hover:bg-muted/40";

export function ArticleItem({ article, lang }: { article: ArticleMeta; lang: Locale }) {
  return (
    <Link href={localePath(lang, `/articles/${article.id}`)} className={rowClass}>
      <NotebookPen className="mx-4.5 size-5 shrink-0 text-muted-foreground" />
      <div className="flex w-full min-w-0 items-start gap-4 border-l p-4">
        <div className="flex min-w-0 flex-1 flex-col gap-y-3">
          <div className="flex w-full items-center justify-between gap-2 text-left select-none">
            <h3 className="text-lg font-semibold">
              <span className="link-underline">{article.title}</span>
            </h3>
          </div>
          <p className="line-clamp-2 text-xs leading-5 font-medium md:text-sm">{article.description}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-xs text-muted-foreground">
              {formatDate(lang, article.published)} · {article.readTime}
            </span>
            {article.tags.map(tag => (
              <Badge key={tag}>#{tag}</Badge>
            ))}
          </div>
        </div>
        <ListThumbnail image={article.image}>
          <NotebookPen className="size-6" />
        </ListThumbnail>
      </div>
    </Link>
  );
}

export function ProjectItem({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <Link href={localePath(lang, `/projects/${project.id}`)} className={rowClass}>
      <FolderCode className="mx-4.5 size-5 shrink-0 text-muted-foreground" />
      <div className="flex w-full min-w-0 items-start gap-4 border-l p-4">
        <div className="flex min-w-0 flex-1 flex-col gap-y-3">
          <div className="flex w-full items-center justify-between text-left select-none">
            <h3 className="text-lg font-semibold">
              <span className="link-underline">{project.name}</span>
            </h3>
          </div>
          <div dangerouslySetInnerHTML={{ __html: markdownToHtml(project.description, "text-xs leading-5 font-medium md:text-sm") }} />
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map(technology => (
              <Badge key={technology}>{technology}</Badge>
            ))}
          </div>
        </div>
        <ListThumbnail image={project.image}>
          <FolderCode className="size-6" />
        </ListThumbnail>
      </div>
    </Link>
  );
}
