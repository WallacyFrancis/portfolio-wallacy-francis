import type { Translation } from "@/content/i18n/types";

export const pt: Translation = {
  ui: {
    nav: { home: "Início", projects: "Projetos" },
    language: { label: "Mudar idioma" },
    profileLinks: { email: "E-mail" },
    copy: { action: "Copiar e-mail", done: "Copiado!", label: "Copiar endereço de e-mail" },
    copyCode: { action: "Copiar código", done: "Copiado!" },
    sections: {
      about: { label: "sobre", title: "Sobre" },
      experience: { label: "experiência", title: "Experiência" },
      "featured-projects": { label: "projetos", title: "Projetos em destaque" },
      "tech-stack": { label: "stack", title: "Tecnologias" },
    },
    home: {
      about: "sobre",
      currently: "atualmente",
      experience: "experiência",
      current: "atual",
      latestArticles: "artigos recentes",
      allArticles: "todos os artigos",
      featuredProjects: "projetos em destaque",
      allProjects: "ver todos os projetos",
      techStack: "tecnologias",
      showMore: "ver mais",
      showLess: "ver menos",
    },
    present: "atual",
    projects: {
      title: "Projetos",
      metaTitle: "Meus projetos",
      description: "Uma coleção do que já construí: aplicações full-stack, experimentos e projetos paralelos.",
      core: "feitos para durar",
      side: "projetos paralelos",
      back: "Voltar aos projetos",
      source: "Código",
      sourceLabel: "Código-fonte no GitHub",
      live: "Ver site",
      liveLabel: "Abrir o site publicado",
      preview: "prévia",
      stack: "tecnologias",
      workStack: "tecnologias com que trabalhei",
      points: "destaques",
      workedOn: "no que trabalhei",
      learned: "o que aprendi",
      openSite: "Abrir o site em uma nova aba:",
      screenshot: "Captura de tela de",
    },
    articles: {
      title: "Artigos",
      metaTitle: "Notas de engenharia de software",
      description: "Notas sobre engenharia frontend, arquitetura e automação.",
      empty: "Nenhum artigo publicado ainda.",
      filter: "Filtrar artigos",
      all: "todos",
      series: "série",
      count: "artigos",
      back: "Voltar aos artigos",
      more: "Mais artigos",
      previous: "anterior",
      next: "próximo",
      moreIn: "mais em",
      onThisPage: "nesta página",
    },
    search: {
      button: "Buscar",
      title: "Buscar no site",
      input: "Buscar páginas, seções e conteúdo",
      placeholder: "Buscar artigos, projetos e páginas…",
      results: "Resultados",
      empty: "nada encontrado para",
      move: "navegar",
      open: "abrir",
      close: "fechar",
      home: "início",
      allArticles: "todos os artigos, séries e categorias",
      built: "o que construí",
      seriesSuffix: "série",
      inOrder: "artigos em ordem de leitura",
      groups: {
        pages: "páginas",
        sections: "seções",
        articles: "artigos",
        projects: "projetos",
        experience: "experiência",
        links: "links",
        content: "em artigos e projetos",
      },
    },
    backToTop: "Voltar ao topo",
    footer: { builtBy: "Feito por", basedOn: "design baseado em" },
  },
  site: {
    description: "Engenheiro de Software Frontend especializado em React, Next.js e TypeScript, criando aplicações web e mobile confiáveis e escaláveis.",
  },
  profile: {
    role: "Engenheiro de Software Frontend",
    slogan: "React, Next.js, TypeScript · Florianópolis, Brasil",
    about:
      "Engenheiro de Software Frontend com mais de 4 anos de experiência construindo, modernizando e escalando aplicações web em React, Next.js e TypeScript, transformando requisitos complexos de produto em interfaces confiáveis e fáceis de manter.\n\nNa Audiency Brasil (uma plataforma que atende anunciantes, artistas e emissoras), combino entrega prática em frontend e mobile com a liderança técnica de uma squad enxuta de até 3 engenheiros. Também atuo em toda a stack com Node.js, Python, APIs REST, bancos de dados e automação de fluxos, e contribuo ativamente como organizador e palestrante na Python Floripa.",
    currently: [
      "Construindo e modernizando aplicações web e mobile na **Audiency Brasil**, com liderança técnica de uma squad de até 3 engenheiros.",
      "Estudando **Cibersegurança (AppSec e Desenvolvimento Seguro)** na UNINTER (início em nov. 2026).",
      "Explorando IA aplicada: **LLMs, agentes de IA, RAG, integrações de ferramentas e automação com n8n**.",
      "Organizando e palestrando na **Python Floripa**.",
    ],
  },
  experiences: [
    {
      positions: [
        {
          title: "Engenheiro de Software Frontend",
          description:
            "Construo, modernizo e mantenho aplicações web e mobile na Audiency Brasil, plataforma que conecta anunciantes, artistas e emissoras, com liderança técnica de uma squad enxuta de até 3 engenheiros.\n\n- **Redução de chamados:** Liderei melhorias de estabilidade e qualidade de entrega no frontend, reduzindo os chamados de suporte de 2–3 por dia para ~2 por semana (queda de mais de 80%, considerando semana de 5 dias).\n- **Modernização de legado:** Conduzi a migração de bases legadas em JavaScript para TypeScript, melhorando a tipagem, a previsibilidade e a manutenção.\n- **Migração da camada de dados:** Planejei e executei a migração da comunicação com a API de GraphQL para REST, simplificando cache, tratamento de erros e desempenho das requisições.\n- **Desenvolvimento mobile:** Criei e evoluí funcionalidades multiplataforma com React Native, mantendo consistência visual e funcional com a web.\n- **Liderança técnica:** Coordenei até 3 engenheiros com code reviews, divisão de tarefas, mentoria e alinhamento com o produto.\n- **Automação de fluxos:** Projetei e implantei automações internas com n8n para integrar ferramentas do time e agilizar rotinas.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Engenheiro de Software Frontend (Estágio)",
          description:
            "Desenvolvi e aprimorei interfaces responsivas para um CRM web em ambiente ágil. Criei componentes reutilizáveis e integrei APIs REST para os fluxos diários de gestão de clientes.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Engenheiro de Software Frontend (Freelance)",
          description:
            "Meu primeiro trabalho freelance em frontend: interfaces em React, estilização de telas e funcionalidades alinhadas ao produto para uma aplicação web de leitura de notas fiscais eletrônicas (NF-e).",
        },
      ],
    },
    {
      positions: [
        {
          title: "Atendente de Suporte ao Cliente",
          description:
            "Atendi chamados de clientes e resolvi problemas com eficiência, desenvolvendo comunicação e resolução de problemas antes de migrar para a engenharia de software.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Instrutor de Informática",
          description:
            "Ministrei cursos de fundamentos de computação (Microsoft Office) e gestão financeira, enquanto contribuía em primeiros projetos web que deram início à minha carreira em software.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Coordenador de Mídia, Organizador e Palestrante (Voluntário)",
          description:
            "Organizador, palestrante e colaborador de mídia visual da comunidade Python Floripa: crio artes e materiais de divulgação, apoio a logística dos eventos e palestro nos encontros locais.",
        },
      ],
    },
    {
      company: "Formação",
      positions: [
        { title: "Tecnólogo em Cibersegurança (AppSec e Desenvolvimento Seguro) | UNINTER", description: "" },
        { title: "Bootcamp de Desenvolvimento Web Full-Stack | Trybe", description: "" },
        { title: "Tecnólogo em Tecnologia da Informação | Universidade Paulista (UNIP)", description: "" },
      ],
    },
  ],
  projects: {
    "audiency-platform": {
      role: "Engenheiro de Software Frontend e Tech Lead",
      description: "Plataforma web e mobile que atende anunciantes, artistas e emissoras de rádio e TV em todo o Brasil.",
      points: ["**Mais de 80% de redução** nos chamados de suporte do frontend (de 2–3/dia para ~2/semana).", "Modernização de **JavaScript para TypeScript**.", "Migração de API de **GraphQL para REST**.", "Liderança técnica de uma squad de até 3 engenheiros."],
      workedOn: ["Arquitetura e estabilidade do frontend.", "Refatoração para TypeScript.", "Migração da camada de API para REST.", "Funcionalidades mobile em React Native.", "Automações internas com n8n.", "Code reviews e mentoria."],
      learned: ["Equilibrar modernização de legado com entrega contínua de produto.", "Reduzir atrito operacional com camadas previsíveis de estado e API.", "Liderar uma squad de engenharia enxuta."],
    },
    "python-floripa": {
      role: "Desenvolvedor Frontend e Organizador da comunidade",
      description: "Plataforma web oficial da comunidade de desenvolvedores Python Floripa, em Florianópolis.",
      points: ["Apresenta a comunidade, seus valores e seus membros.", "Mantém os membros informados sobre os próximos eventos.", "Publica o Juramento de Turing, o compromisso da comunidade com inclusão e respeito.", "Oferece aos visitantes um canal de contato com a organização."],
      workedOn: ["Aplicação Next.js com componentes reutilizáveis, hooks customizados e rotas de API.", "Tipagem estática com TypeScript e estilização com Tailwind CSS."],
      learned: [],
    },
    "lumina-creative": {
      role: "Desenvolvedor Full-Stack",
      description: "Aplicação web conceitual para uma agência, feita com Next.js App Router, Server Actions e Supabase PostgreSQL.",
      points: ["Dados do portfólio buscados no servidor em um banco **Supabase (PostgreSQL)**.", "Formulário de contato tratado com **Server Actions**, salvando leads sem rotas de API.", "Design responsivo, mobile-first, com menu lateral animado."],
      workedOn: ["Arquitetura no estilo CMS para gerenciar o portfólio dinamicamente.", "Captação de leads pelo formulário de contato.", "Interface responsiva com tipagem estrita em TypeScript."],
      learned: [],
    },
    "task-master": {
      role: "Desenvolvedor Frontend",
      description: "Landing page interativa, com motion design, para um conceito de SaaS de gestão de tarefas assistido por IA.",
      points: ["Seção de funcionalidades em Bento Grid responsivo.", "Seção de preços com alternância mensal/anual.", "Animações de entrada e microinterações suaves."],
      workedOn: ["Interface em modo escuro com glassmorphism e degradês.", "Menu lateral mobile-first.", "Otimização de meta tags e Core Web Vitals."],
      learned: [],
    },
    "admin-dash": {
      role: "Desenvolvedor Frontend",
      description: "Dashboard administrativo moderno feito com Next.js 16, tabelas de dados, gráficos interativos e formulários validados por schema.",
      points: ["Tabelas de dados com TanStack Table.", "Gráficos interativos com Recharts.", "Formulários validados com React Hook Form e Zod."],
      workedOn: ["Interface do dashboard com Tailwind CSS e Radix UI."],
      learned: [],
    },
    "financial-control": {
      role: "Desenvolvedor Mobile",
      description: "Aplicativo mobile de controle de finanças pessoais feito com Flutter e Dart.",
      points: ["Visão do saldo total.", "Controle de receitas e despesas.", "Registro de transações financeiras."],
      workedOn: ["App Flutter com interface Material Design 3."],
      learned: [],
    },
  },
  categories: {
    Languages: "Linguagens",
    Frontend: "Frontend",
    "Mobile & Desktop": "Mobile e Desktop",
    "Backend & APIs": "Backend e APIs",
    Databases: "Bancos de dados",
    "DevOps, Testing & Automation": "DevOps, testes e automação",
    "AI & Security": "IA e segurança",
  },
  terms: {
    "Customer Support": "Suporte ao cliente",
    Troubleshooting: "Resolução de problemas",
    Communication: "Comunicação",
    Teaching: "Ensino",
    "IT Fundamentals": "Fundamentos de TI",
    "Web Basics": "Fundamentos da web",
    "Community Building": "Construção de comunidade",
    "Public Speaking": "Palestras",
    "Event Organization": "Organização de eventos",
    "Visual Design": "Design visual",
    Cybersecurity: "Cibersegurança",
    "Secure Development": "Desenvolvimento seguro",
    "Information Technology": "Tecnologia da Informação",
    "Software Fundamentals": "Fundamentos de software",
    Agile: "Ágil",
    "Automated Testing": "Testes automatizados",
    "LLMs & AI Agents": "LLMs e agentes de IA",
    "Workflow Automation": "Automação de fluxos",
    "AppSec / Cybersecurity": "AppSec / Cibersegurança",
  },
};
