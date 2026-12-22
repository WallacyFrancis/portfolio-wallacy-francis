// Projetos provisórios. "core" aparece em "built to last", "side" em "side hustles".
export type Project = {
  id: string;
  name: string;
  type: "core" | "side";
  kind: "work" | "personal";
  role: string;
  period: string;
  description: string;
  technologies: string[];
  points: string[];
  workedOn: string[];
  learned: string[];
  image?: string;
  preview?: string;
  sourceCode?: string;
};

const sample = (
  id: string,
  name: string,
  extra: Partial<Project> = {}
): Project => ({
  id,
  name,
  type: "core",
  kind: "personal",
  role: "[Seu papel]",
  period: "2026",
  description: "Texto provisório: uma frase dizendo o que o projeto faz e para quem.",
  technologies: ["TypeScript", "Next.js", "React", "PostgreSQL"],
  points: [
    "A **primeira funcionalidade** importante.",
    "A **segunda funcionalidade** importante.",
  ],
  workedOn: ["O que **você** fez no projeto.", "Outra parte que ficou com você."],
  learned: ["O principal aprendizado.", "Outro aprendizado."],
  image: "/images/projects/placeholder.svg",
  preview: "https://example.com",
  sourceCode: "https://github.com/WallacyFrancis",
  ...extra,
});

export const PROJECTS: Project[] = [
  sample("projeto-um", "[Projeto um]", { kind: "work" }),
  sample("projeto-dois", "[Projeto dois]"),
  sample("projeto-tres", "[Projeto três]"),
];
