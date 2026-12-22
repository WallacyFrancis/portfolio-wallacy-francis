// "core" projects show under "built to last", "side" ones under "side hustles".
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

export const PROJECTS: Project[] = [
  {
    id: "audiency-platform",
    name: "Audiency Platform",
    type: "core",
    kind: "work",
    role: "Frontend Software Engineer & Tech Lead",
    period: "2022 - present",
    description: "Web and mobile platform serving advertisers, artists, and radio/TV broadcasters across Brazil.",
    technologies: ["React", "Next.js", "TypeScript", "React Native", "REST APIs", "GraphQL", "Styled Components", "n8n", "Docker"],
    points: ["**80%+ reduction** in frontend support tickets (from 2–3/day to ~2/week).", "Legacy **JavaScript-to-TypeScript** modernization.", "**GraphQL-to-REST** API migration.", "Technical leadership for a squad of up to 3 engineers."],
    workedOn: ["Frontend architecture and stability.", "TypeScript refactoring.", "REST API layer migration.", "React Native mobile features.", "Internal n8n automation workflows.", "Code reviews and mentoring."],
    learned: ["Balancing legacy modernization with continuous product delivery.", "Reducing operational friction through predictable state and API layers.", "Leading a lean engineering squad."],
  },
  {
    id: "python-floripa",
    name: "Python Floripa",
    type: "core",
    kind: "personal",
    role: "Frontend Developer & Community Organizer",
    period: "2025",
    description: "Official web platform for the Python Floripa developer community in Florianópolis, Brazil.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"],
    points: ["Introduces the community, its values, and its members.", "Keeps members up to date on upcoming events.", "Publishes the Turing Oath, the community's commitment to inclusion and respect.", "Gives visitors a way to contact the organizers."],
    workedOn: ["Next.js application with reusable components, custom hooks, and API routes.", "Static typing with TypeScript and styling with Tailwind CSS."],
    learned: [],
    sourceCode: "https://github.com/WallacyFrancis/python-floripa",
  },
  {
    id: "lumina-creative",
    name: "Lumina Creative",
    type: "core",
    kind: "personal",
    role: "Full-Stack Developer",
    period: "2026",
    description: "Concept agency web application built with Next.js App Router, Server Actions, and Supabase PostgreSQL.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Server Actions"],
    points: ["Portfolio data fetched server-side from a **Supabase (PostgreSQL)** database.", "Contact form handled by **Server Actions**, saving leads without API routes.", "Responsive, mobile-first design with an animated navigation drawer."],
    workedOn: ["CMS-like architecture for dynamic portfolio management.", "Lead capture through the contact form.", "Responsive UI with strict TypeScript typing."],
    learned: [],
    preview: "https://lumina-creative-xi.vercel.app",
    sourceCode: "https://github.com/WallacyFrancis/lumina-creative",
  },
  {
    id: "task-master",
    name: "Task Master",
    type: "side",
    kind: "personal",
    role: "Frontend Developer",
    period: "2026",
    description: "Interactive landing page for an AI-assisted task management SaaS concept with motion design.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Firebase Hosting"],
    points: ["Responsive Bento Grid feature section.", "Pricing section with a monthly/annual toggle.", "Smooth entrance animations and micro-interactions."],
    workedOn: ["Dark-mode interface with glassmorphism and gradients.", "Mobile-first navigation drawer.", "Meta tags and Core Web Vitals optimization."],
    learned: [],
    preview: "https://task-master-pied-beta.vercel.app",
    sourceCode: "https://github.com/WallacyFrancis/task-master",
  },
  {
    id: "admin-dash",
    name: "Admin Dash",
    type: "side",
    kind: "personal",
    role: "Frontend Developer",
    period: "2026",
    description: "Modern administrative dashboard built with Next.js 16, data tables, interactive charts, and schema-validated forms.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "TanStack Table", "Recharts", "React Hook Form", "Zod"],
    points: ["Data tables with TanStack Table.", "Interactive charts with Recharts.", "Forms validated with React Hook Form and Zod."],
    workedOn: ["Dashboard interface built with Tailwind CSS and Radix UI."],
    learned: [],
    preview: "https://admin-dash-pi-ten.vercel.app",
    sourceCode: "https://github.com/WallacyFrancis/admin-dash",
  },
  {
    id: "financial-control",
    name: "Financial Control",
    type: "side",
    kind: "personal",
    role: "Mobile Developer",
    period: "2025",
    description: "Personal finance tracking mobile application built with Flutter and Dart.",
    technologies: ["Flutter", "Dart"],
    points: ["Total balance overview.", "Income and expense tracking.", "Financial transaction records."],
    workedOn: ["Flutter app with a Material Design 3 interface."],
    learned: [],
    sourceCode: "https://github.com/WallacyFrancis/financial-control",
  },
];
