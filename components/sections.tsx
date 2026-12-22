import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Box, BoxContent, BoxHeader } from "@/components/ui";
import { ArticleItem, ProjectItem } from "@/components/items";
import { PositionItem } from "@/components/position-item";
import { getPageContent } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import { getArticles, toMeta } from "@/lib/articles";
import { markdownToHtml } from "@/lib/markdown";
import { cn } from "@/lib/utils";

export async function About() {
  const { ui, profile } = await getPageContent();
  return (
    <Box>
      <BoxHeader eyebrow={ui.home.about} id="about" />
      <BoxContent className="space-y-4">
        <div dangerouslySetInnerHTML={{ __html: markdownToHtml(profile.about, "max-w-[65ch] text-sm leading-7") }} />
        <div>
          <p className="font-mono text-xs text-muted-foreground">{ui.home.currently}</p>
          <ul className="mt-1.5 space-y-1">
            {profile.currently.map(line => (
              <li key={line} className="flex items-start gap-3">
                <span aria-hidden="true" className="font-mono leading-7 text-brand">▸</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(line, "text-sm leading-7") }} />
              </li>
            ))}
          </ul>
        </div>
      </BoxContent>
    </Box>
  );
}

export async function ExperienceSection() {
  const { ui, experiences } = await getPageContent();
  return (
    <Box>
      <BoxHeader eyebrow={ui.home.experience} id="experience" />
      <BoxContent className="p-0">
        {experiences.map((experience, index) => {
          const { isCurrent } = experience;
          return (
            <div key={experience.company} className="space-y-4 p-4 not-last:border-b">
              <div className="flex items-center space-x-4 px-2">
                <span className="relative flex size-2">
                  {isCurrent && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-fill opacity-75 motion-reduce:animate-none" />
                  )}
                  <span className={cn("relative inline-flex size-2 rounded-full", isCurrent ? "bg-brand-fill" : "bg-foreground/60")} />
                </span>
                <h3 className="text-xl font-black">{experience.company}</h3>
                {isCurrent && <span className="font-mono text-xs text-brand">{ui.home.current}</span>}
              </div>
              <div className="relative space-y-4 pl-1 before:absolute before:left-3 before:h-full before:w-px before:bg-border">
                {experience.positions.map((position, i) => (
                  <PositionItem
                    key={position.title}
                    position={position}
                    html={markdownToHtml(position.description)}
                    defaultOpen={index === 0 && i === 0}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </BoxContent>
    </Box>
  );
}

function SeeAll({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-end gap-2 border-t px-4 py-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
    </Link>
  );
}

/** Renders nothing, separator included, until there is a published article. */
export async function LatestArticles() {
  const { lang, ui } = await getPageContent();
  const articles = getArticles().slice(0, 3);
  if (articles.length === 0) return null;
  return (
    <>
      <Box>
        <BoxHeader className="pb-4" eyebrow={ui.home.latestArticles} id="latest-articles" />
        <div className="flex w-full flex-col">
          {articles.map(article => (
            <ArticleItem key={article.id} article={toMeta(article)} lang={lang} />
          ))}
        </div>
        <SeeAll href={localePath(lang, "/articles")} label={ui.home.allArticles} />
      </Box>
    </>
  );
}

export async function FeaturedProjects() {
  const { lang, ui, projects } = await getPageContent();
  return (
    <Box>
      <BoxHeader className="pb-4" eyebrow={ui.home.featuredProjects} id="featured-projects" />
      {projects.filter(project => project.type === "core").slice(0, 3).map(project => (
        <ProjectItem key={project.id} project={project} lang={lang} />
      ))}
      <SeeAll href={localePath(lang, "/projects")} label={ui.home.allProjects} />
    </Box>
  );
}

export async function TechStack() {
  const { ui, techStack, techCategories } = await getPageContent();
  return (
    <Box>
      <BoxHeader eyebrow={ui.home.techStack} id="tech-stack" />
      <BoxContent className="space-y-5">
        {techCategories.map(category => (
          <div key={category.id} className="space-y-2">
            <p className="font-mono text-xs text-muted-foreground">{category.label.toLowerCase()}</p>
            <div className="flex flex-wrap gap-2">
              {techStack.filter(item => item.category === category.id).map(item => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-9 items-center gap-2 rounded-md border !border-solid px-3 text-sm transition-colors hover:!border-brand/60 hover:bg-muted/40"
                >
                  {item.logo && (
                    <img src={item.logoDark ?? item.logo} alt="" data-wiggle width={16} height={16} loading="lazy" decoding="async"
                      className="size-4 shrink-0 object-contain" />
                  )}
                  {item.icon && <item.icon className="size-4 shrink-0 text-brand" />}
                  <span>{item.title}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </BoxContent>
    </Box>
  );
}
