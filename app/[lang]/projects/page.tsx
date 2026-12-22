import type { Metadata } from "next";
import { ProjectItem } from "@/components/items";
import { PageLayout } from "@/components/page-layout";
import { Box, BoxHeader, Spacer } from "@/components/ui";
import { getPageContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { ui } = await getPageContent();
  return { title: ui.projects.metaTitle };
}

export default async function ProjectsPage() {
  const { lang, ui, projects: all } = await getPageContent();
  const groups = [
    { id: "built-to-last", eyebrow: ui.projects.core, type: "core" },
    { id: "side-hustles", eyebrow: ui.projects.side, type: "side" },
  ];
  return (
    <PageLayout title={ui.projects.title} description={ui.projects.description}>
      {groups.map(group => {
        const projects = all.filter(project => project.type === group.type);
        if (!projects.length) return null;
        return (
          <div key={group.id}>
            <Spacer />
            <Box>
              <BoxHeader className="pb-4" eyebrow={group.eyebrow} id={group.id} />
              {projects.map(project => (
                <ProjectItem key={project.id} project={project} lang={lang} />
              ))}
            </Box>
          </div>
        );
      })}
      <Spacer />
    </PageLayout>
  );
}
