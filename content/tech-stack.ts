import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Cable,
  CodeXml,
  Database,
  DatabaseZap,
  FlaskConical,
  GitBranch,
  GitPullRequest,
  Layers,
  Monitor,
  Paintbrush,
  Palette,
  ShieldCheck,
  Smartphone,
  TabletSmartphone,
  Target,
  TextSearch,
  Webhook,
  Wind,
  Workflow,
  Zap,
} from "lucide-react";

export const TECH_STACK_CATEGORIES = [
  "Languages",
  "Frontend",
  "Mobile & Desktop",
  "Backend & APIs",
  "Databases",
  "DevOps, Testing & Automation",
  "AI & Security",
] as const;

type TechStackItem = {
  title: string;
  category: (typeof TECH_STACK_CATEGORIES)[number];
  href: string;
  logo?: string;
  logoDark?: string;
  icon?: LucideIcon;
};

export const TECH_STACK: TechStackItem[] = [
  {
    title: "TypeScript",
    category: "Languages",
    href: "https://www.typescriptlang.org/",
    logo: "/icons/tech/typescript.svg",
  },
  {
    title: "JavaScript",
    category: "Languages",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    logo: "/icons/tech/javascript.svg",
  },
  {
    title: "Python",
    category: "Languages",
    href: "https://www.python.org/",
    logo: "/icons/tech/python.svg",
  },
  {
    title: "HTML5",
    category: "Languages",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icon: CodeXml,
  },
  {
    title: "CSS3",
    category: "Languages",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    icon: Palette,
  },
  {
    title: "SQL",
    category: "Languages",
    href: "https://en.wikipedia.org/wiki/SQL",
    icon: Database,
  },
  {
    title: "Dart",
    category: "Languages",
    href: "https://dart.dev/",
    icon: Target,
  },
  {
    title: "React",
    category: "Frontend",
    href: "https://react.dev/",
    logo: "/icons/tech/react.svg",
  },
  {
    title: "Next.js",
    category: "Frontend",
    href: "https://nextjs.org/",
    logo: "/icons/tech/nextjs.svg",
  },
  {
    title: "Styled Components",
    category: "Frontend",
    href: "https://styled-components.com/",
    icon: Paintbrush,
  },
  {
    title: "Tailwind CSS",
    category: "Frontend",
    href: "https://tailwindcss.com/",
    icon: Wind,
  },
  {
    title: "Redux",
    category: "Frontend",
    href: "https://redux.js.org/",
    icon: Layers,
  },
  {
    title: "React Native",
    category: "Mobile & Desktop",
    href: "https://reactnative.dev/",
    icon: Smartphone,
  },
  {
    title: "Electron",
    category: "Mobile & Desktop",
    href: "https://www.electronjs.org/",
    icon: Monitor,
  },
  {
    title: "Flutter",
    category: "Mobile & Desktop",
    href: "https://flutter.dev/",
    icon: TabletSmartphone,
  },
  {
    title: "Node.js",
    category: "Backend & APIs",
    href: "https://nodejs.org/",
    logo: "/icons/tech/nodejs.svg",
  },
  {
    title: "REST APIs",
    category: "Backend & APIs",
    href: "https://en.wikipedia.org/wiki/REST",
    icon: Cable,
  },
  {
    title: "GraphQL",
    category: "Backend & APIs",
    href: "https://graphql.org/",
    logo: "/icons/tech/graphql.svg",
  },
  {
    title: "MySQL",
    category: "Databases",
    href: "https://www.mysql.com/",
    icon: Database,
  },
  {
    title: "PostgreSQL",
    category: "Databases",
    href: "https://www.postgresql.org/",
    logo: "/icons/tech/postgresql.svg",
  },
  {
    title: "MongoDB",
    category: "Databases",
    href: "https://www.mongodb.com/",
    logo: "/icons/tech/mongodb.svg",
  },
  {
    title: "Supabase",
    category: "Databases",
    href: "https://supabase.com/",
    icon: DatabaseZap,
  },
  {
    title: "Docker",
    category: "DevOps, Testing & Automation",
    href: "https://www.docker.com/",
    logo: "/icons/tech/docker.svg",
  },
  {
    title: "Git",
    category: "DevOps, Testing & Automation",
    href: "https://git-scm.com/",
    icon: GitBranch,
  },
  {
    title: "GitHub",
    category: "DevOps, Testing & Automation",
    href: "https://github.com/",
    icon: GitPullRequest,
  },
  {
    title: "CI/CD",
    category: "DevOps, Testing & Automation",
    href: "https://en.wikipedia.org/wiki/CI/CD",
    icon: Workflow,
  },
  {
    title: "Automated Testing",
    category: "DevOps, Testing & Automation",
    href: "https://en.wikipedia.org/wiki/Test_automation",
    icon: FlaskConical,
  },
  {
    title: "n8n",
    category: "DevOps, Testing & Automation",
    href: "https://n8n.io/",
    icon: Webhook,
  },
  {
    title: "LLMs & AI Agents",
    category: "AI & Security",
    href: "https://www.anthropic.com/engineering/building-effective-agents",
    icon: Bot,
  },
  {
    title: "RAG",
    category: "AI & Security",
    href: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation",
    icon: TextSearch,
  },
  {
    title: "Workflow Automation",
    category: "AI & Security",
    href: "https://en.wikipedia.org/wiki/Workflow_automation",
    icon: Zap,
  },
  {
    title: "AppSec / Cybersecurity",
    category: "AI & Security",
    href: "https://owasp.org/www-project-top-ten/",
    icon: ShieldCheck,
  },
];
