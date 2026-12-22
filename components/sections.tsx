import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Box, BoxContent, BoxHeader, Pattern } from "@/components/ui";
import { ArticleItem, ProjectItem } from "@/components/items";
import { PositionItem } from "@/components/position-item";
import { EXPERIENCES, PROFILE } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { TECH_STACK, TECH_STACK_CATEGORIES } from "@/content/tech-stack";
import { getArticles, toMeta } from "@/lib/articles";
import { markdownToHtml } from "@/lib/markdown";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <Box>
      <BoxHeader eyebrow="about" id="about" />
      <BoxContent className="space-y-4">
        <div dangerouslySetInnerHTML={{ __html: markdownToHtml(PROFILE.about, "max-w-[65ch] text-sm leading-7") }} />
        <div>
          <p className="font-mono text-xs text-muted-foreground">currently</p>
          <ul className="mt-1.5 space-y-1">
            {PROFILE.currently.map(line => (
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

export function ExperienceSection() {
  return (
    <Box>
      <BoxHeader eyebrow="experience" id="experience" />
      <BoxContent className="p-0">
        {EXPERIENCES.map((experience, index) => {
          const isCurrent = experience.positions.some(position => position.year.includes("present"));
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
                {isCurrent && <span className="font-mono text-xs text-brand">current</span>}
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
export function LatestArticles() {
  const articles = getArticles().slice(0, 3);
  if (articles.length === 0) return null;
  return (
    <>
      <Box>
        <BoxHeader className="pb-4" eyebrow="latest articles" id="latest-articles" />
        <div className="flex w-full flex-col">
          {articles.map(article => (
            <ArticleItem key={article.id} article={toMeta(article)} />
          ))}
        </div>
        <SeeAll href="/articles" label="all articles" />
      </Box>
      <Pattern />
    </>
  );
}

export function FeaturedProjects() {
  return (
    <Box>
      <BoxHeader className="pb-4" eyebrow="featured projects" id="featured-projects" />
      {PROJECTS.filter(project => project.type === "core").slice(0, 3).map(project => (
        <ProjectItem key={project.id} project={project} />
      ))}
      <SeeAll href="/projects" label="see all projects" />
    </Box>
  );
}

export function TechStack() {
  return (
    <Box>
      <BoxHeader eyebrow="tech stack" id="tech-stack" />
      <BoxContent className="space-y-5">
        {TECH_STACK_CATEGORIES.map(category => (
          <div key={category} className="space-y-2">
            <p className="font-mono text-xs text-muted-foreground">{category.toLowerCase()}</p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.filter(item => item.category === category).map(item => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-9 items-center gap-2 rounded-md border !border-solid px-3 text-sm transition-colors hover:!border-brand/60 hover:bg-muted/40"
                >
                  {item.logo && (
                    <img src={item.logo} alt="" data-wiggle width={16} height={16} loading="lazy" decoding="async"
                      className={cn("size-4 shrink-0 object-contain", item.logoDark && "dark:hidden")} />
                  )}
                  {item.logoDark && (
                    <img src={item.logoDark} alt="" data-wiggle width={16} height={16} loading="lazy" decoding="async"
                      className="hidden size-4 shrink-0 object-contain dark:block" />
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
