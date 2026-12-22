// Todo o texto marcado com "[...]" é provisório: troque pelas suas informações.

export const SITE = {
  name: "Wallacy Francis",
  domain: "wallacy-francis",
  description:
    "Meu espaço digital: projetos, aprendizados e ideias sobre desenvolvimento de software.",
};

export const PROFILE = {
  displayName: "Wallacy Francis",
  role: "[Seu cargo, ex.: Desenvolvedor de Software]",
  slogan: "[Três coisas que você curte...]",
  avatar: "/avatar.svg",
  email: "seu-email@exemplo.com",
  shellPath: "~/wallacy",
  terminal: [
    "ship apps --with nextjs",
    "blog --today-i-learned",
    "learn --something-new",
  ],
  about:
    "Sou **[seu cargo]** na **[sua empresa]**. Este é um texto provisório sobre **o que você constrói**, com quais partes do produto trabalha e o que faz **fora do trabalho**.",
  currently: [
    "Trabalhando em **[projeto ou produto atual]**.",
    "Estudando **[assunto 1]**, **[assunto 2]** e **[assunto 3]**.",
    "Escrevendo aqui o que aprendo.",
  ],
};

export const PROFILE_LINKS = [
  { title: "Empresa", detail: "onde trabalho hoje", href: "#", icon: "work" },
  { title: "Currículo", detail: "PDF · [link]", href: "#", icon: "resume" },
  { title: "GitHub", detail: "@WallacyFrancis", href: "https://github.com/WallacyFrancis", icon: "github" },
  { title: "LinkedIn", detail: "[seu-usuario]", href: "#", icon: "linkedin" },
  { title: "X", detail: "@[seu-usuario]", href: "#", icon: "x" },
  { title: "Email", detail: PROFILE.email, copy: PROFILE.email, icon: "email" },
] as const;

export const SOCIAL_LINKS = [
  { name: "GitHub", icon: "github", url: "https://github.com/WallacyFrancis" },
  { name: "LinkedIn", icon: "linkedin", url: "#" },
  { name: "X (Twitter)", icon: "x", url: "#" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Projects", href: "/projects" },
] as const;

export const HOME_SECTIONS = [
  { id: "about", label: "about", title: "About", keywords: "bio who now currently doing" },
  { id: "experience", label: "experience", title: "Experience", keywords: "work jobs career cv" },
  { id: "latest-articles", label: "articles", title: "Latest articles", keywords: "blog" },
  { id: "featured-projects", label: "projects", title: "Featured projects", keywords: "" },
  { id: "tech-stack", label: "stack", title: "Tech stack", keywords: "skills tools languages" },
] as const;

export type ExperiencePosition = {
  title: string;
  year: string;
  description: string;
  skills: string[];
};

export type Experience = { company: string; positions: ExperiencePosition[] };

export const EXPERIENCES: Experience[] = [
  {
    company: "[Empresa atual]",
    positions: [
      {
        title: "[Cargo atual]",
        year: "01.2026 - present",
        description:
          "Texto provisório: o que você constrói hoje, **o impacto** e de que parte do sistema cuida.",
        skills: ["TypeScript", "Node.js", "PostgreSQL", "React"],
      },
      {
        title: "[Cargo anterior]",
        year: "01.2025 - 12.2025",
        description:
          "Texto provisório: um projeto que você **liderou** e o resultado.\n\nOutra entrega importante do período.",
        skills: ["TypeScript", "React", "Redis"],
      },
    ],
  },
  {
    company: "[Empresa anterior]",
    positions: [
      {
        title: "[Cargo]",
        year: "01.2024 - 12.2024",
        description: "- Primeira responsabilidade.\n- Segunda responsabilidade.",
        skills: ["Next.js", "React", "Docker"],
      },
    ],
  },
  {
    company: "Education",
    positions: [
      {
        title: "[Curso] | [Instituição]",
        year: "01.2021 - 12.2024",
        description: "Texto provisório sobre o que você estudou.",
        skills: ["Algorithms", "Networking", "Relational Databases"],
      },
    ],
  },
];
