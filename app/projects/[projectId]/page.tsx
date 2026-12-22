import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Footer } from "@/components/footer";
import { GithubIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { ReadingProgress } from "@/components/scroll-widgets";
import { Badge, Box, BoxContent, BoxHeader, LinkBtn, Pattern } from "@/components/ui";
import { PROJECTS } from "@/content/projects";
import { markdownToHtml } from "@/lib/markdown";

type Props = { params: Promise<{ projectId: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(project => ({ projectId: project.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projectId } = await params;
  const project = PROJECTS.find(item => item.id === projectId);
  return { title: project?.name, description: project?.description };
}

export default async function ProjectPage({ params }: Props) {
  const { projectId } = await params;
  const project = PROJECTS.find(item => item.id === projectId);
  if (!project) notFound();

  const { name, description, kind, role, period, technologies, image, preview, sourceCode } = project;
  const host = preview ? new URL(preview).host.replace(/^www\./, "") : undefined;
  const lists = [
    { eyebrow: "main points", items: project.points },
    { eyebrow: "what i worked on", items: project.workedOn },
    { eyebrow: "what i learned", items: project.learned },
  ].filter(section => section.items.length > 0);

  return (
    <>
      <ReadingProgress />
      <Navbar className="top-1" />
      <main className="mx-auto min-h-screen max-w-3xl" aria-label="Main content">
        <Pattern className="h-14">
          <div className="z-1 mx-2 mt-auto flex w-full items-center justify-between">
            <LinkBtn label="Back to projects" tooltip="Back to projects" tooltipSide="right" iconOnly href="/projects">
              <ArrowLeft />
            </LinkBtn>
            <div className="flex items-center gap-2">
              {sourceCode && (
                <LinkBtn label="Source code on GitHub" external className="text-xs" variant="default" href={sourceCode}>
                  Source
                  <GithubIcon className="size-3" />
                </LinkBtn>
              )}
              {preview && (
                <LinkBtn label="Open the live site" external className="text-xs" variant="default" href={preview}>
                  Live site
                  <ExternalLink className="size-3" />
                </LinkBtn>
              )}
            </div>
          </div>
        </Pattern>

        <Box>
          <BoxHeader className="pt-4">
            <h1 className="text-2xl !font-black md:text-3xl">{name}</h1>
          </BoxHeader>
          <BoxContent className="space-y-2">
            <p className="text-foreground/80">{description}</p>
            <p className="font-mono text-xs text-muted-foreground">{role} · {period}</p>
          </BoxContent>
        </Box>

        {image && (
          <>
            <Pattern />
            <Box>
              <BoxHeader eyebrow="preview" />
              <BoxContent>
                <a
                  href={preview}
                  target="_blank"
                  rel="noopener"
                  aria-label={host ? `Open ${host} in a new tab` : undefined}
                  className="group block overflow-hidden rounded-lg border bg-muted/40 transition-colors hover:!border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                >
                  <div className="flex items-center gap-3 border-b px-3 py-2">
                    <div className="flex gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                    </div>
                    {host && (
                      <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-round border bg-background px-3 py-0.5 font-mono text-xs text-muted-foreground">
                        <span className="truncate">{host}</span>
                        <ExternalLink className="size-3 shrink-0 transition-colors group-hover:text-brand" />
                      </span>
                    )}
                    <div className="w-[42px]" aria-hidden="true" />
                  </div>
                  <div className="overflow-hidden">
                    <img src={image} alt={`Screenshot of ${name}`} width={1280} height={800} loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                  </div>
                </a>
              </BoxContent>
            </Box>
          </>
        )}

        <Pattern />
        <Box>
          <BoxHeader eyebrow={kind === "personal" ? "tech stack" : "technologies i worked with"} />
          <BoxContent className="flex flex-wrap gap-1.5">
            {technologies.map(technology => (
              <Badge key={technology}>{technology}</Badge>
            ))}
          </BoxContent>
        </Box>

        {lists.map(section => (
          <div key={section.eyebrow}>
            <Pattern />
            <Box>
              <BoxHeader eyebrow={section.eyebrow} />
              <BoxContent>
                <div
                  className="max-w-[65ch] text-sm leading-6 text-foreground/80 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:font-mono [&_li]:before:text-brand [&_li]:before:content-['▸'] [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:space-y-2"
                  dangerouslySetInnerHTML={{ __html: markdownToHtml(section.items.map(item => `- ${item}`).join("\n")) }}
                />
              </BoxContent>
            </Box>
          </div>
        ))}
        <Pattern />
      </main>
      <Footer />
    </>
  );
}
