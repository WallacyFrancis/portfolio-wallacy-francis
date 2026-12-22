export const SITE = {
  name: "Wallacy Francis",
  domain: "wallacy-francis",
  description:
    "Frontend Software Engineer specializing in React, Next.js, and TypeScript—building reliable, scalable web and mobile applications.",
};

export const PROFILE = {
  displayName: "Wallacy Francis",
  role: "Frontend Software Engineer",
  slogan: "React, Next.js, TypeScript, React Native · Florianópolis, Brazil",
  avatar: "/avatar.jpg",
  email: "wallacy_francis@hotmail.com",
  shellPath: "~/wallacy",
  terminal: [
    "build --stack react,nextjs,typescript",
    "migrate --from graphql --to rest",
    "automate --with n8n,python",
  ],
  about:
    "Frontend Software Engineer with 4+ years of experience building, modernizing, and scaling web applications in React, Next.js, and TypeScript—turning complex product requirements into reliable, maintainable interfaces.\n\nAt Audiency Brasil (a platform serving advertisers, artists, and broadcasters), I combine hands-on frontend and mobile delivery with technical leadership for a lean squad of up to 3 engineers. I also work across the stack with Node.js, Python, REST APIs, databases, and workflow automation, and actively contribute as an organizer and speaker at Python Floripa.",
  currently: [
    "Building and modernizing web and mobile applications at **Audiency Brasil** while providing technical leadership for a squad of up to 3 engineers.",
    "Studying **Cybersecurity (AppSec & Secure Development)** at UNINTER (started Nov 2026).",
    "Exploring applied AI: **LLMs, AI agents, RAG, tool integrations, and n8n workflow automation**.",
    "Organizing and speaking at **Python Floripa**.",
  ],
};

export const PROFILE_LINKS = [
  { title: "GitHub", detail: "@WallacyFrancis", href: "https://github.com/WallacyFrancis", icon: "github" },
  { title: "LinkedIn", detail: "in/wallacy-francis", href: "https://www.linkedin.com/in/wallacy-francis/", icon: "linkedin" },
  { title: "Email", detail: PROFILE.email, copy: PROFILE.email, icon: "email" },
] as const;

export const SOCIAL_LINKS = [
  { name: "GitHub", icon: "github", url: "https://github.com/WallacyFrancis" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/wallacy-francis/" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
] as const;

export const HOME_SECTIONS = [
  { id: "about", label: "about", title: "About", keywords: "bio who now currently doing" },
  { id: "experience", label: "experience", title: "Experience", keywords: "work jobs career cv" },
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
    company: "Audiency",
    positions: [
      {
        title: "Frontend Software Engineer",
        year: "09.2022 - present",
        description:
          "Build, modernize, and maintain web and mobile applications at Audiency Brasil—a platform connecting advertisers, artists, and broadcasters—while providing technical leadership for a lean squad of up to 3 engineers.\n\n- **Support Ticket Reduction:** Led structural stability and delivery-quality improvements on the frontend, cutting support tickets from 2–3 per day to ~2 per week (80%+ drop based on a 5-day workweek).\n- **Legacy Modernization:** Spearheaded the migration of legacy JavaScript codebases to TypeScript, improving static type safety, predictability, and maintainability.\n- **Data-Layer Migration:** Planned and executed the API communication migration from GraphQL to REST, simplifying caching, error handling, and request performance.\n- **Mobile Development:** Developed and evolved cross-platform mobile features with React Native, maintaining visual and functional consistency with the web platform.\n- **Squad Technical Leadership:** Coordinated up to 3 engineers through code reviews, task breakdown, technical mentoring, and product alignment.\n- **Workflow Automation:** Designed and deployed internal automation workflows using n8n to integrate team tools and streamline operational routines.",
        skills: ["React", "Next.js", "TypeScript", "JavaScript", "REST APIs", "GraphQL", "React Native", "n8n", "Docker", "CI/CD"],
      },
    ],
  },
  {
    company: "INTESIS Brasil Tecnologia",
    positions: [
      {
        title: "Frontend Software Engineer (Internship)",
        year: "05.2022 - 08.2022",
        description:
          "Developed and improved responsive frontend interfaces for a CRM web application in an agile environment. Built reusable UI components and integrated RESTful APIs to support day-to-day customer management workflows.",
        skills: ["React", "JavaScript", "REST APIs", "HTML5", "CSS3", "Agile"],
      },
    ],
  },
  {
    company: "InovaMind",
    positions: [
      {
        title: "Frontend Software Engineer (Freelance)",
        year: "05.2021 - 06.2021",
        description:
          "First freelance frontend engineering engagement: built React interfaces, screen styling, and product-aligned features for a Brazilian e-invoice (NF-e) parsing web application.",
        skills: ["React", "JavaScript", "HTML5", "CSS3"],
      },
    ],
  },
  {
    company: "Algar Tech",
    positions: [
      {
        title: "Customer Support Representative",
        year: "06.2019 - 06.2021",
        description:
          "Handled inbound customer support requests, troubleshooting client issues efficiently and developing strong communication and problem-solving skills prior to transitioning into software engineering.",
        skills: ["Customer Support", "Troubleshooting", "Communication"],
      },
    ],
  },
  {
    company: "MASTERCOMP INFORMATICA",
    positions: [
      {
        title: "IT Instructor",
        year: "03.2015 - 04.2016",
        description:
          "Taught computing fundamentals (Microsoft Office) and financial management courses while contributing to early web application projects that sparked my career in software engineering.",
        skills: ["Teaching", "IT Fundamentals", "Web Basics"],
      },
    ],
  },
  {
    company: "Python Floripa",
    positions: [
      {
        title: "Media Coordinator, Organizer & Speaker (Volunteer)",
        year: "01.2024 - present",
        description:
          "Active organizer, speaker, and visual media contributor for the Python Floripa community—creating visual assets and promotional materials, supporting event logistics, and speaking at local meetups.",
        skills: ["Community Building", "Public Speaking", "Event Organization", "Visual Design"],
      },
    ],
  },
  {
    company: "Education",
    positions: [
      {
        title: "Associate Degree, Cybersecurity (AppSec & Secure Development) | UNINTER",
        year: "11.2026 - 11.2028",
        description:
          "",
        skills: ["AppSec", "Cybersecurity", "Secure Development"],
      },
      {
        title: "Full-Stack Web Development Bootcamp | Trybe",
        year: "2021 - 2022",
        description:
          "",
        skills: ["JavaScript", "TypeScript", "React", "Node.js", "MySQL", "Docker"],
      },
      {
        title: "Associate Degree, Information Technology | Universidade Paulista (UNIP)",
        year: "2020 - 2021",
        description:
          "",
        skills: ["Information Technology", "Software Fundamentals"],
      },
    ],
  },
];
