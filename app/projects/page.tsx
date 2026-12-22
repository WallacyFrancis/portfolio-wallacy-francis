import type { Metadata } from "next";
import { ProjectItem } from "@/components/items";
import { PageLayout } from "@/components/page-layout";
import { Box, BoxHeader, Pattern } from "@/components/ui";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = { title: "My Projects" };

export default function ProjectsPage() {
  const groups = [
    { id: "built-to-last", eyebrow: "built to last", type: "core" },
    { id: "side-hustles", eyebrow: "side hustles", type: "side" },
  ];
  return (
    <PageLayout path="/projects" description="A collection of things I’ve built, full-stack apps, experiments, and side projects.">
      {groups.map(group => {
        const projects = PROJECTS.filter(project => project.type === group.type);
        if (!projects.length) return null;
        return (
          <div key={group.id}>
            <Pattern />
            <Box>
              <BoxHeader className="pb-4" eyebrow={group.eyebrow} id={group.id} />
              {projects.map(project => (
                <ProjectItem key={project.id} project={project} />
              ))}
            </Box>
          </div>
        );
      })}
      <Pattern />
    </PageLayout>
  );
}
