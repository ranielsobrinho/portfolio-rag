import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

type Language = "en" | "pt-BR";
type Theme = "light" | "dark";
type LocalizedText = Record<Language, string>;

type Project = {
  id: string;
  name: string;
  category: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  tags: string[];
  link: string;
};

type ResumeEntry = { role: string; company: string; period: string; location: string; bullets: string[] };
type ResumeContent = {
  impactEyebrow: string; impactTitle: string; impactSummary: string;
  metrics: { value: string; label: string; note: string }[];
  experienceEyebrow: string; experienceTitle: string; experienceSummary: string;
  roles: ResumeEntry[];
  skillsEyebrow: string; skillsTitle: string; skills: { category: string; items: string[] }[];
  educationTitle: string; education: string; educationDetail: string; certificationsTitle: string; certifications: string[]; languagesTitle: string; languages: string;
};

type Message = { id: number; role: "bot" | "user"; text: string };

const copy = {
  en: {
    navWork: "Work", navExperience: "Experience", navAbout: "About", navContact: "Contact", availability: "BACKEND ENGINEER · FORTALEZA",
    themeDark: "Dark", themeLight: "Light", themeToDark: "Switch to dark theme", themeToLight: "Switch to light theme",
    languageToPortuguese: "Switch language to Brazilian Portuguese", languageToEnglish: "Switch language to English",
    eyebrow: "BACKEND SOFTWARE ENGINEER · NODE.JS · DISTRIBUTED SYSTEMS", heroFirst: "Backend systems,", heroSecond: "built for real work.", intro: "I’m a backend-focused software engineer with 5 years of experience building SaaS products, integrations, and distributed systems. At G4Flex, I work across Node.js services, PostgreSQL, and messaging workflows.",
    exploreWork: "Explore selected work", aboutPortfolio: "About my approach", downloadResume: "Download résumé", linkedin: "LinkedIn", email: "Email", independent: "BACKEND SOFTWARE ENGINEER", fortaleza: "FORTALEZA, BRAZIL · UTC−3", scroll: "SCROLL TO EXPLORE ↓",
    selection: "A SELECTION", sectionFirst: "Things I’ve been", sectionSecond: "working on.", sectionNote: "Projects from my workspace, each built around a problem worth understanding.", moreProjects: "More projects will be added as this portfolio takes shape.",
    aboutLabel: "THE PERSON BEHIND THE BUILDS", stamp: "CURIOUS", stampSecond: "BY DEFAULT", aboutFirst: "Engineering with purpose.", aboutSecond: "From API to impact.", aboutPara1: "I’m a backend engineer at G4Flex, building multi-tenant integrations, messaging workflows, and SaaS capabilities used by real businesses.", aboutPara2: "I work across the product lifecycle—from APIs and data models to deployment and observability—with a focus on reliable systems and measurable outcomes.", getInTouch: "Get in touch", projectAside: "PRODUCTS, SYSTEMS\n& IMPACT.",
    nextUp: "LET’S CONNECT", contactFirst: "Have a backend", contactSecond: "or systems", contactEmphasis: "challenge?", contactText: "I’m based in Fortaleza, Brazil. Reach out by email, connect on LinkedIn, or download my résumé for more detail.",
    footer: "MADE WITH INTENTION", backToTop: "BACK TO TOP", askAboutWork: "Ask about my work", guideDemo: "Portfolio guide · demo", guideTitle: "Portfolio guide", demoNotes: "Demo · portfolio notes", chatDate: "A QUICK INTRODUCTION", chatIntro: "Hi! I can answer using the project summaries and résumé highlights shown here. This is a scripted demo, not a live AI or document-search service yet.", tryAsking: "TRY ASKING", chatPlaceholder: "Ask about my work…", sendMessage: "Send message", chatDisclaimer: "Answers use portfolio and résumé summaries; no live AI connection yet.",
    metaDescription: "Backend software engineer with 5 years of experience building SaaS products, integrations, and distributed systems. Based in Fortaleza, Brazil.",
    sampleQuestion: "How can I make this clearer?", sampleInput: "Write a message", callReceived: "CALL RECEIVED", welcome: "Welcome", howHelp: "“How can I help?”", schedule: "Schedule", questions: "Questions", localSession: "LOCAL SESSION", transcriptionReady: "TRANSCRIPTION READY", onDevice: "ON DEVICE", askRanGPT: "What impact did your work have?", askMeetnote: "What is your tech stack?", askVoiceAI: "Tell me about Barbershop MVP", repository: "View project repository", artMake: "MAKE IT", artMatter: "MATTER", tagStreamingAI: "STREAMING · AI", tagVoiceFlow: "VOICE · WORKFLOW", tagLocalPrivate: "LOCAL · PRIVATE", tagBookingAdmin: "BOOKING · ADMIN", tagMessagingQueue: "MESSAGING · QUEUE", tagRetailInventory: "RETAIL · INVENTORY",
  },
  "pt-BR": {
    navWork: "Projetos", navExperience: "Experiência", navAbout: "Sobre", navContact: "Contato", availability: "BACKEND · FORTALEZA",
    themeDark: "Escuro", themeLight: "Claro", themeToDark: "Ativar tema escuro", themeToLight: "Ativar tema claro",
    languageToPortuguese: "Mudar idioma para português", languageToEnglish: "Mudar idioma para inglês",
    eyebrow: "ENGENHEIRO DE SOFTWARE BACKEND · NODE.JS · SISTEMAS DISTRIBUÍDOS", heroFirst: "Sistemas backend,", heroSecond: "feitos para o mundo real.", intro: "Sou engenheiro de software com foco em backend e 5 anos de experiência em produtos SaaS, integrações e sistemas distribuídos. Na G4Flex, trabalho com serviços Node.js, PostgreSQL e fluxos de mensageria.",
    exploreWork: "Conheça alguns projetos", aboutPortfolio: "Minha forma de trabalhar", downloadResume: "Baixar currículo", linkedin: "LinkedIn", email: "E-mail", independent: "ENGENHEIRO DE SOFTWARE BACKEND", fortaleza: "FORTALEZA, BRASIL · UTC−3", scroll: "ROLE PARA EXPLORAR ↓",
    selection: "ALGUNS PROJETOS", sectionFirst: "O que venho", sectionSecond: "construindo.", sectionNote: "Projetos do meu workspace, cada um voltado a um problema que vale a pena entender.", moreProjects: "Outros projetos serão adicionados enquanto este portfólio ganha forma.",
    aboutLabel: "QUEM ESTÁ POR TRÁS DOS PROJETOS", stamp: "CURIOSO", stampSecond: "POR NATUREZA", aboutFirst: "Engenharia com propósito.", aboutSecond: "Da API ao impacto.", aboutPara1: "Sou engenheiro backend na G4Flex, onde desenvolvo integrações multi-tenant, fluxos de mensageria e recursos SaaS usados por empresas.", aboutPara2: "Atuo em diferentes etapas do produto — de APIs e modelos de dados a deploy e observabilidade — com foco em sistemas confiáveis e resultados mensuráveis.", getInTouch: "Entre em contato", projectAside: "PRODUTOS, SISTEMAS\nE IMPACTO.",
    nextUp: "VAMOS CONVERSAR", contactFirst: "Tem um desafio", contactSecond: "de backend", contactEmphasis: "ou sistemas?", contactText: "Moro em Fortaleza, Brasil. Fale comigo por e-mail, conecte-se pelo LinkedIn ou baixe meu currículo para saber mais.",
    footer: "FEITO COM INTENÇÃO", backToTop: "VOLTAR AO TOPO", askAboutWork: "Pergunte sobre meu trabalho", guideDemo: "Guia do portfólio · demonstração", guideTitle: "Guia do portfólio", demoNotes: "Demonstração · notas do portfólio", chatDate: "UMA BREVE APRESENTAÇÃO", chatIntro: "Olá! Posso responder com base nos resumos dos projetos e destaques do currículo exibidos aqui. Esta é uma demonstração com respostas predefinidas, ainda sem IA ao vivo ou busca em documentos.", tryAsking: "EXPERIMENTE PERGUNTAR", chatPlaceholder: "Pergunte sobre meu trabalho…", sendMessage: "Enviar mensagem", chatDisclaimer: "Respostas usam resumos do portfólio e currículo; sem IA ao vivo.",
    metaDescription: "Engenheiro de software backend com 5 anos de experiência em produtos SaaS, integrações e sistemas distribuídos. De Fortaleza, Brasil.",
    sampleQuestion: "Como posso deixar isso mais claro?", sampleInput: "Escreva uma mensagem", callReceived: "CHAMADA RECEBIDA", welcome: "Boas-vindas", howHelp: "“Como posso ajudar?”", schedule: "Agendamento", questions: "Dúvidas", localSession: "SESSÃO LOCAL", transcriptionReady: "TRANSCRIÇÃO PRONTA", onDevice: "NO DISPOSITIVO", askRanGPT: "Quais resultados você alcançou?", askMeetnote: "Qual é sua stack?", askVoiceAI: "Conte sobre o Barbershop MVP", repository: "Ver repositório do projeto", artMake: "FAÇA", artMatter: "VALER", tagStreamingAI: "IA · STREAMING", tagVoiceFlow: "VOZ · FLUXO", tagLocalPrivate: "LOCAL · PRIVADO", tagBookingAdmin: "AGENDA · GESTÃO", tagMessagingQueue: "MENSAGENS · FILA", tagRetailInventory: "VAREJO · ESTOQUE",
  },
} satisfies Record<Language, Record<string, string>>;

const resumeContent: Record<Language, ResumeContent> = {
  en: {
    impactEyebrow: "MEASURABLE OUTCOMES", impactTitle: "Engineering that moves\nbusiness forward.", impactSummary: "Selected results from my work on messaging, integrations, and SaaS products at G4Flex.",
    metrics: [
      { value: "≈20", label: "businesses on Meta middleware", note: "Facebook & Instagram" },
      { value: "7,533", label: "messages processed per day", note: "average platform volume" },
      { value: "Months → 24h", label: "account activation turnaround", note: "from months to one day" },
      { value: "R$25k", label: "estimated monthly cost reduction", note: "chatbot service refactor" },
    ],
    experienceEyebrow: "PROFESSIONAL EXPERIENCE", experienceTitle: "Building backend products\nat G4Flex.", experienceSummary: "Five years growing from software engineering intern to software engineer, working across backend services, integrations, and product delivery.",
    roles: [
      { role: "Software Engineer", company: "G4Flex Business & Services", period: "Jan 2023 — Present", location: "Fortaleza, Brazil", bullets: [
        "Designed and built multi-tenant middleware for Meta’s Facebook and Instagram APIs. It serves nearly 20 customers and handles an average of 7,533 messages per day; activation workflows that could take months were reduced to as little as 24 hours.",
        "Contributed to an omnichannel CRM integrated with WhatsApp, Telegram, Instagram, and email; the product implementation helped the company close contracts with more than 20 customers.",
        "Added SMS as a FlexUC channel, integrating providers including Zenvia, Infobip, and Pontaltech for enterprise customers.",
        "Built event-driven workflows with BullMQ and RabbitMQ, including retries and dead-letter queues. Refactored a chatbot dialogue service, reducing reliance on IBM bots and an estimated R$25,000 in monthly costs.",
        "Containerized services with Docker, contributed to Kubernetes deployments, and configured monitoring and alerts with Prometheus and Grafana.",
      ] },
      { role: "Software Engineer Intern", company: "G4Flex Business & Services", period: "Nov 2021 — Jan 2023", location: "Fortaleza, Brazil", bullets: [
        "Helped build the company’s native CRM from its early stages, contributing to backend services and React features, then integrating it with the FlexUC omnichannel platform.",
        "Developed Node.js and PostgreSQL features and REST APIs in a team, participating in code reviews and collaborative Git workflows. Promoted to Software Engineer in January 2023.",
      ] },
    ],
    skillsEyebrow: "TOOLS & PRACTICE", skillsTitle: "A backend-first toolkit.", skills: [
      { category: "Backend & architecture", items: ["Node.js", "TypeScript", "Express", "Fastify", "REST APIs", "Microservices", "Clean Architecture", "TDD"] },
      { category: "Messaging & systems", items: ["BullMQ", "RabbitMQ", "Event-driven systems", "Multi-tenant SaaS", "gRPC"] },
      { category: "Data", items: ["PostgreSQL", "MongoDB", "Redis"] },
      { category: "Cloud & operations", items: ["AWS · S3 / RDS / ECS / EKS", "Docker", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "Jaeger", "CI/CD"] },
      { category: "Frontend", items: ["React", "Redux", "Vite", "Tailwind CSS"] },
    ],
    educationTitle: "Education", education: "Systems Analysis and Development", educationDetail: "Multiversa · In progress · Expected 2027", certificationsTitle: "Certifications", certifications: ["Claude Academy: Claude Code 101 · 2026", "NestJS Microservices", "NodeJS Pro: Advanced Streams, Design Patterns & Performance", "React Front to Back · 2022"], languagesTitle: "Languages", languages: "Portuguese · Native / English · Advanced",
  },
  "pt-BR": {
    impactEyebrow: "RESULTADOS MENSURÁVEIS", impactTitle: "Engenharia que impulsiona\nresultados de negócio.", impactSummary: "Resultados selecionados do meu trabalho com mensageria, integrações e produtos SaaS na G4Flex.",
    metrics: [
      { value: "≈20", label: "empresas usando o middleware Meta", note: "Facebook e Instagram" },
      { value: "7.533", label: "mensagens processadas por dia", note: "média da plataforma" },
      { value: "Meses → 24h", label: "tempo para ativação de contas", note: "de meses para até um dia" },
      { value: "R$ 25 mil", label: "redução estimada de custos mensais", note: "refatoração do serviço de chatbot" },
    ],
    experienceEyebrow: "EXPERIÊNCIA PROFISSIONAL", experienceTitle: "Construindo produtos backend\nna G4Flex.", experienceSummary: "Cinco anos de evolução, de estagiário de engenharia de software a software engineer, atuando em serviços backend, integrações e entrega de produtos.",
    roles: [
      { role: "Software Engineer", company: "G4Flex Business & Services", period: "Jan 2023 — atual", location: "Fortaleza, Brasil", bullets: [
        "Desenhei e implementei um middleware multi-tenant para as APIs Meta de Facebook e Instagram. Ele atende quase 20 clientes e processa em média 7.533 mensagens por dia; fluxos de ativação que podiam levar meses foram reduzidos para até 24 horas.",
        "Contribuí para a evolução do CRM omnichannel integrado a WhatsApp, Telegram, Instagram e e-mail; a implementação do produto ajudou a empresa a fechar contratos com mais de 20 clientes.",
        "Implementei o canal SMS no FlexUC, integrando provedores como Zenvia, Infobip e Pontaltech para clientes enterprise.",
        "Desenvolvi fluxos event-driven com BullMQ e RabbitMQ, incluindo retries e dead-letter queues. Refatorei o serviço de diálogo do chatbot, reduzindo a dependência de bots IBM e gerando redução estimada de R$ 25 mil em custos mensais.",
        "Containerizei serviços com Docker, participei de deploys em Kubernetes e configurei monitoramento e alertas com Prometheus e Grafana.",
      ] },
      { role: "Estagiário de Engenharia de Software", company: "G4Flex Business & Services", period: "Nov 2021 — Jan 2023", location: "Fortaleza, Brasil", bullets: [
        "Contribuí para a criação do CRM nativo desde as primeiras etapas, atuando em serviços backend e funcionalidades com React, além da integração com a plataforma omnichannel FlexUC.",
        "Desenvolvi funcionalidades com Node.js, PostgreSQL e APIs REST em equipe, participando de code reviews e fluxos colaborativos com Git. Promovido a Software Engineer em janeiro de 2023.",
      ] },
    ],
    skillsEyebrow: "TECNOLOGIAS & PRÁTICAS", skillsTitle: "Um conjunto de ferramentas\ncom foco em backend.", skills: [
      { category: "Backend & arquitetura", items: ["Node.js", "TypeScript", "Express", "Fastify", "APIs REST", "Microsserviços", "Clean Architecture", "TDD"] },
      { category: "Mensageria & sistemas", items: ["BullMQ", "RabbitMQ", "Sistemas event-driven", "SaaS multi-tenant", "gRPC"] },
      { category: "Dados", items: ["PostgreSQL", "MongoDB", "Redis"] },
      { category: "Cloud & operações", items: ["AWS · S3 / RDS / ECS / EKS", "Docker", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "Jaeger", "CI/CD"] },
      { category: "Frontend", items: ["React", "Redux", "Vite", "Tailwind CSS"] },
    ],
    educationTitle: "Formação", education: "Análise e Desenvolvimento de Sistemas", educationDetail: "Multiversa · Em andamento · Conclusão prevista para 2027", certificationsTitle: "Certificações", certifications: ["Claude Academy: Claude Code 101 · 2026", "NestJS Microservices", "NodeJS Pro: Advanced Streams, Design Patterns & Performance", "React Front to Back · 2022"], languagesTitle: "Idiomas", languages: "Português · Nativo / Inglês · Avançado",
  },
};

const projects: Project[] = [
  {
    id: "rangpt", name: "RanGPT", category: { en: "AI & COMMUNICATION", "pt-BR": "IA E COMUNICAÇÃO" }, status: { en: "IN DEVELOPMENT", "pt-BR": "EM DESENVOLVIMENTO" },
    description: { en: "A streaming AI chat app with a React and TypeScript interface, a Fastify API, and conversation history stored in MongoDB.", "pt-BR": "Aplicação de chat com IA e respostas em streaming, interface em React e TypeScript, API Fastify e histórico de conversas no MongoDB." },
    tags: ["React", "TypeScript", "Fastify", "OpenAI API"], link: "https://github.com/ranielsobrinho/llm-chat",
  },
  {
    id: "atende", name: "Atende IA", category: { en: "VOICE & AUTOMATION", "pt-BR": "VOZ E AUTOMAÇÃO" }, status: { en: "MVP IN DEVELOPMENT", "pt-BR": "MVP EM DESENVOLVIMENTO" },
    description: { en: "A Brazilian Portuguese voice reception prototype for dental and physiotherapy clinics, with an API, dialogue editor, and Python runtime.", "pt-BR": "Protótipo de recepção por voz em português brasileiro para clínicas odontológicas e de fisioterapia, com API, editor de diálogos e runtime em Python." },
    tags: ["Fastify", "Python", "React Flow", "PostgreSQL"], link: "https://github.com/ranielsobrinho/atende-ia",
  },
  {
    id: "meetnote", name: "Meetnote", category: { en: "DESKTOP & PRODUCTIVITY", "pt-BR": "DESKTOP E PRODUTIVIDADE" }, status: { en: "OPEN SOURCE", "pt-BR": "CÓDIGO ABERTO" },
    description: { en: "A local-first meeting recorder for Linux that captures audio, transcribes with whisper.cpp, and creates summaries with a local LLM.", "pt-BR": "Gravador de reuniões local para Linux que captura áudio, transcreve com whisper.cpp e gera resumos com um modelo de linguagem local." },
    tags: ["Python", "SQLite", "whisper.cpp", "Ollama"], link: "",
  },
  {
    id: "barbershop", name: "Barbershop MVP", category: { en: "BOOKING & BUSINESS TOOLS", "pt-BR": "AGENDAMENTO E GESTÃO" }, status: { en: "REAL CLIENT PROJECT", "pt-BR": "PROJETO COM CLIENTE REAL" },
    description: { en: "A full-stack booking and management system built for a real barbershop client. Customers book online while staff use a React admin panel; independent Fastify services handle scheduling, availability, and custom WhatsApp updates and reminders through WAME or Zapster.", "pt-BR": "Sistema full-stack de agendamento e gestão desenvolvido para um cliente real de barbearia. Clientes agendam online e a equipe usa um painel React; serviços independentes em Fastify cuidam de agenda, disponibilidade e mensagens e lembretes personalizados pelo WAME ou Zapster." },
    tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "gRPC"], link: "https://github.com/ranielsobrinho/barbershop-mvp",
  },
  {
    id: "pre-wedding", name: "Pre-Wedding Service", category: { en: "MESSAGING & SCHEDULING", "pt-BR": "MENSAGENS E AGENDAMENTO" }, status: { en: "IN DEVELOPMENT", "pt-BR": "EM DESENVOLVIMENTO" },
    description: { en: "A Node.js and TypeScript service that schedules WhatsApp messages, such as wedding save-the-dates, through ZapsterAPI, with Redis-backed job processing.", "pt-BR": "Serviço em Node.js e TypeScript que agenda mensagens de WhatsApp, como avisos de casamento, pela ZapsterAPI, com processamento de tarefas usando Redis." },
    tags: ["Node.js", "TypeScript", "Express", "Bull", "Redis"], link: "https://github.com/ranielsobrinho/pre-wedding-service",
  },
  {
    id: "dorper-moda", name: "Dorper Moda", category: { en: "RETAIL & INVENTORY", "pt-BR": "VAREJO E ESTOQUE" }, status: { en: "BUSINESS APP", "pt-BR": "SISTEMA COMERCIAL" },
    description: { en: "A fashion retail management app for tracking inventory, sales, and clients, with a React frontend and a Node.js, TypeScript, and MongoDB API.", "pt-BR": "Sistema de gestão para loja de moda, com controle de estoque, vendas e clientes. Conta com frontend em React e API em Node.js, TypeScript e MongoDB." },
    tags: ["React", "Node.js", "TypeScript", "Express", "MongoDB"], link: "https://github.com/ranielsobrinho/dorper-moda",
  },
];

const knowledge = [
  { keys: ["rangpt", "ran gpt", "streaming", "chat app", "chat"], answer: { en: "RanGPT is a streaming AI chat app. Its frontend uses React and TypeScript, the API uses Fastify, and conversation history is stored in MongoDB. It uses OpenAI's Responses API.", "pt-BR": "RanGPT é uma aplicação de chat com IA e respostas em streaming. O frontend usa React e TypeScript, a API usa Fastify e o histórico fica no MongoDB. O projeto usa a Responses API da OpenAI." } },
  { keys: ["atende", "voice", "clinic", "clinics", "reception", "voz", "clínica", "clinica", "recepção", "recepcao"], answer: { en: "Atende IA is a Brazilian Portuguese voice reception prototype for dental and physiotherapy clinics. Its workspace includes a Fastify API, visual dialogue editor, and Python runtime. The MVP is still in development.", "pt-BR": "Atende IA é um protótipo de recepção por voz em português brasileiro para clínicas odontológicas e de fisioterapia. O projeto inclui API Fastify, editor visual de diálogos e runtime Python. O MVP está em desenvolvimento." } },
  { keys: ["meetnote", "meeting", "recorder", "transcri", "privacy", "local", "reunião", "reuniao", "gravador"], answer: { en: "Meetnote is a local-first meeting recorder for Linux. It records microphone and system audio, transcribes with whisper.cpp, and can summarize with a local LLM through Ollama. Meeting data stays on the user's device.", "pt-BR": "Meetnote é um gravador de reuniões local para Linux. Ele grava o microfone e o áudio do sistema, transcreve com whisper.cpp e pode resumir com um modelo local via Ollama. Os dados das reuniões ficam no dispositivo do usuário." } },
  { keys: ["barbershop", "barber", "booking", "appointment", "barbearia", "agendamento", "barbeiro"], answer: { en: "Barbershop MVP is an online booking and administration system. Customers can browse services, check availability, and request appointments. Staff manage appointments, services, business hours, blocked dates, and booking settings. The project uses React, TypeScript, Fastify, PostgreSQL, and Prisma.", "pt-BR": "Barbershop MVP é um sistema de agendamento online e administração. Clientes podem consultar serviços, verificar disponibilidade e solicitar horários. A equipe gerencia agendamentos, serviços, expediente, bloqueios e configurações. O projeto usa React, TypeScript, Fastify, PostgreSQL e Prisma." } },
  { keys: ["pre-wedding", "wedding", "save the date", "zapster", "casamento", "whatsapp", "mensagem"], answer: { en: "Pre-Wedding Service schedules WhatsApp messages, such as wedding save-the-dates, through ZapsterAPI. Its stack includes Node.js, TypeScript, Express, Bull, and Redis.", "pt-BR": "Pre-Wedding Service agenda mensagens de WhatsApp, como avisos de casamento, pela ZapsterAPI. A stack inclui Node.js, TypeScript, Express, Bull e Redis." } },
  { keys: ["dorper", "moda", "fashion", "retail", "inventory", "stock", "sales", "estoque", "vendas", "loja", "roupa"], answer: { en: "Dorper Moda is a retail management app for inventory, sales, and clients. It has a React frontend and a Node.js, TypeScript, Express, and MongoDB API.", "pt-BR": "Dorper Moda é um sistema de gestão comercial para estoque, vendas e clientes. Tem frontend em React e API em Node.js, TypeScript, Express e MongoDB." } },
  { keys: ["g4flex", "5 years", "five years", "5 anos", "experience", "experiência", "experiencia", "career", "carreira", "professional background", "resume", "résumé", "cv", "currículo", "curriculo", "work", "trabalho", "impact", "resultados", "internship", "intern", "estágio", "estagiário", "meta", "meta middleware", "meta api", "7,533", "7.533", "25k", "25 mil", "dead-letter", "dlq", "sms channel", "canal sms", "messages processed", "messages per day", "mensagens por dia", "messaging workflows"], answer: { en: "Raniel is a backend-focused Software Engineer at G4Flex, where he has worked since 2021 and became a Software Engineer in 2023 after an internship. He built multi-tenant middleware for Meta APIs used by nearly 20 customers and handling an average of 7,533 messages a day. He helped reduce account activation from months to as little as 24 hours, contributed to an omnichannel CRM that helped close more than 20 customer contracts, and refactored a chatbot service for an estimated R$25,000 in monthly savings. He also works with enterprise SMS integrations and resilient asynchronous workflows.", "pt-BR": "Raniel é Software Engineer com foco em backend na G4Flex, onde trabalha desde 2021 e tornou-se Software Engineer em 2023, após um estágio. Desenvolveu middleware multi-tenant para APIs Meta usado por quase 20 clientes e responsável por uma média de 7.533 mensagens por dia. Ajudou a reduzir ativações de contas de meses para até 24 horas, contribuiu para um CRM omnichannel que ajudou a fechar contratos com mais de 20 clientes e refatorou um serviço de chatbot, com redução estimada de R$ 25 mil em custos mensais. Também atua com integrações SMS enterprise e fluxos assíncronos resilientes." } },
  { keys: ["skills", "skill set", "tech stack", "technologies", "technical skills", "rabbitmq", "bullmq", "kubernetes", "postgresql", "observability", "habilidades", "tecnologias", "stack", "mensageria", "arquitetura", "aws", "docker", "tools", "ferramentas", "react", "typescript", "node.js", "nodejs", "express", "fastify", "mongodb", "redis", "english", "inglês", "portuguese", "português", "languages", "idiomas"], answer: { en: "His core skills include Node.js, TypeScript, Express, Fastify, REST APIs, microservices, PostgreSQL, MongoDB, Redis, BullMQ, RabbitMQ, event-driven architecture, and multi-tenant SaaS. He also works with AWS, Docker, Kubernetes, Prometheus, Grafana, React, Redux, Vite, OpenTelemetry, and Jaeger. Portuguese is native and English is advanced.", "pt-BR": "Suas principais habilidades incluem Node.js, TypeScript, Express, Fastify, APIs REST, microsserviços, PostgreSQL, MongoDB, Redis, BullMQ, RabbitMQ, arquitetura event-driven e SaaS multi-tenant. Também trabalha com AWS, Docker, Kubernetes, Prometheus, Grafana, React, Redux, Vite, OpenTelemetry e Jaeger. Português nativo e inglês avançado." } },
  { keys: ["education", "degree", "graduation", "multiversa", "formação", "formacao", "graduação", "graduacao", "faculdade"], answer: { en: "Raniel is studying Systems Analysis and Development at Multiversa, with expected completion in 2027.", "pt-BR": "Raniel cursa Análise e Desenvolvimento de Sistemas na Multiversa, com conclusão prevista para 2027." } },
  { keys: ["certification", "certifications", "certificate", "certificação", "certificações", "certificado", "claude code"], answer: { en: "Listed certifications include Claude Academy: Claude Code 101 (2026), NestJS Microservices, NodeJS Pro in Advanced Streams, Design Patterns and Performance, and React Front to Back (2022).", "pt-BR": "Entre as certificações listadas estão Claude Academy: Claude Code 101 (2026), NestJS Microservices, NodeJS Pro em Advanced Streams, Design Patterns and Performance e React Front to Back (2022)." } },
];

const suggestionKeys = ["askRanGPT", "askMeetnote", "askVoiceAI"] as const;
const resumeUrl = "https://drive.google.com/file/d/1FfaRDUqnmvsMPdJx-MHNEXa2zEt5XSbY/view?usp=sharing";
const linkedInUrl = "https://www.linkedin.com/in/raniel-sobrinho-1b249514b/";
const emailAddress = "ranielsobrinho.dev@gmail.com";

function readPreference<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return allowed.includes(value as T) ? value as T : fallback;
  } catch {
    return fallback;
  }
}

function ProjectArtwork({ id, language, t }: { id: string; language: Language; t: typeof copy[Language] }) {
  if (id === "rangpt") {
    return (
      <div className="project-visual visual-rangpt">
        <div className="window"><div className="window-head"><i /><i /><i /><span>rangpt / conversation</span></div><div className="chat-lines">
          <div className="line-user">{t.sampleQuestion}</div><div className="line-ai"><b>R</b><span className="line-block"><i /><i /><i /></span></div><div className="line-ai short"><b /><span className="line-block"><i /><i /></span></div><div className="input-ghost">{t.sampleInput} <span>↗</span></div>
        </div></div><span className="visual-tag">{t.tagStreamingAI}</span>
      </div>
    );
  }
  if (id === "atende") {
    return (
      <div className="project-visual visual-atende"><div className="flow-card flow-start"><span>{t.callReceived}</span><b>{t.welcome}</b><small>{t.howHelp}</small></div><div className="flow-connector" /><div className="flow-branch"><div><span>01</span>{t.schedule}</div><div><span>02</span>{t.questions}</div></div><span className="visual-tag">{t.tagVoiceFlow}</span></div>
    );
  }
  if (id === "meetnote") {
    return (
      <div className="project-visual visual-meetnote"><div className="recorder"><div className="record-top"><span className="record-dot" /> {t.localSession} <span className="record-time">18:42</span></div><div className="waveform">{Array.from({ length: 19 }, (_, index) => <i key={index} />)}</div><div className="transcript"><span>00:18</span><b>{language === "en" ? "Let’s capture the important parts." : "Vamos registrar os pontos importantes."}</b></div><div className="recorder-footer"><span>{t.transcriptionReady}</span><span>{t.onDevice}</span></div></div><span className="visual-tag">{t.tagLocalPrivate}</span></div>
    );
  }
  if (id === "barbershop") {
    return (
      <div className="project-visual visual-barbershop"><div className="booking-card"><div className="booking-brand"><span>SC</span><b>Seu Carlos</b><small>{language === "en" ? "BARBERSHOP" : "BARBEARIA"}</small></div><div className="booking-row"><span>{language === "en" ? "Choose a service" : "Escolha um serviço"}</span><b>{language === "en" ? "Classic cut" : "Corte clássico"}<i>R$</i></b></div><div className="booking-row"><span>{language === "en" ? "Available time" : "Horário disponível"}</span><b>14:30 <i>↓</i></b></div><div className="booking-button">{language === "en" ? "REQUEST BOOKING" : "SOLICITAR HORÁRIO"}</div></div><span className="visual-tag">{t.tagBookingAdmin}</span></div>
    );
  }
  if (id === "pre-wedding") {
    return (
      <div className="project-visual visual-wedding"><div className="message-card"><span className="message-chip">WHATSAPP · {language === "en" ? "SCHEDULED" : "AGENDADO"}</span><div className="message-bubble">{language === "en" ? "Save the date! We can’t wait to celebrate with you." : "Reserve a data! Mal podemos esperar para celebrar com você."}</div><div className="message-time">{language === "en" ? "Scheduled for tomorrow · 09:00" : "Agendada para amanhã · 09:00"}</div></div><span className="visual-tag">{t.tagMessagingQueue}</span></div>
    );
  }
  return (
    <div className="project-visual visual-dorper"><div className="inventory-card"><div className="inventory-head"><span>DORPER <b>MODA</b></span><small>{language === "en" ? "STORE OVERVIEW" : "VISÃO GERAL DA LOJA"}</small></div><div className="inventory-metrics"><div><small>{language === "en" ? "ITEMS IN STOCK" : "ITENS NO ESTOQUE"}</small><b>248</b></div><div><small>{language === "en" ? "SALES THIS MONTH" : "VENDAS NO MÊS"}</small><b>36</b></div></div><div className="inventory-line"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div><span className="visual-tag">{t.tagRetailInventory}</span></div>
  );
}

function ProjectCard({ project, language, t, index }: { project: Project; language: Language; t: typeof copy[Language]; index: number }) {
  return (
    <article className={`project-card project-${project.id}`}>
      <ProjectArtwork id={project.id} language={language} t={t} />
      <div className="project-info"><div className="project-top"><span className="project-index">{String(index + 1).padStart(2, "0")} / {project.category[language]}</span><span className="project-status"><i /> {project.status[language]}</span></div>
        <h3>{project.name}</h3><p>{project.description[language]}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.link && <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">{t.repository}</a>}
      </div>
    </article>
  );
}

function getAnswer(question: string, language: Language) {
  const normalized = question.toLocaleLowerCase();
  const projectMatches = knowledge.slice(0, projects.length).filter((entry) => entry.keys.some((key) => normalized.includes(key)));
  const resumeMatches = knowledge.slice(projects.length).filter((entry) => entry.keys.some((key) => normalized.includes(key)));
  if (projectMatches.length) return projectMatches.map((project) => project.answer[language]).join(" ");
  const technologyProjects = projects.filter((project) => project.tags.some((tag) => normalized.includes(tag.toLowerCase())));
  if (technologyProjects.length && /which|what|projects|project|quais|qual|projetos|projeto/.test(normalized)) {
    const names = technologyProjects.map((project) => project.name).join(", ");
    return language === "en" ? `Projects using that technology include: ${names}.` : `Projetos que usam essa tecnologia: ${names}.`;
  }
  if (/projects|projetos|portfolio|portfólio/.test(normalized)) {
    return language === "en"
      ? "The projects featured here are RanGPT, Atende IA, Meetnote, Barbershop MVP, Pre-Wedding Service, and Dorper Moda. Ask me about one by name for its summary."
      : "Os projetos desta página são RanGPT, Atende IA, Meetnote, Barbershop MVP, Pre-Wedding Service e Dorper Moda. Pergunte pelo nome de um deles para ver o resumo.";
  }
  if (resumeMatches.length) return resumeMatches.map((entry) => entry.answer[language]).join(" ");
  if (/experience|resume|cv|background|career|about raniel|experiência|experiencia|currículo|curriculo|formação|formacao|carreira/.test(normalized)) {
    return language === "en"
      ? "The portfolio includes a professional timeline, impact highlights, technical skills, education, and certifications. Ask about G4Flex, backend experience, or a specific technology."
      : "O portfólio apresenta trajetória profissional, resultados, habilidades técnicas, formação e certificações. Pergunte sobre a G4Flex, experiência backend ou uma tecnologia específica.";
  }
  if (/which|work|built|quais|trabalho/.test(normalized)) {
    return language === "en"
      ? "The projects featured here are RanGPT, Atende IA, Meetnote, Barbershop MVP, Pre-Wedding Service, and Dorper Moda. Ask me about one by name for its summary."
      : "Os projetos desta página são RanGPT, Atende IA, Meetnote, Barbershop MVP, Pre-Wedding Service e Dorper Moda. Pergunte pelo nome de um deles para ver o resumo.";
  }
  return language === "en"
    ? "I can answer from the six project summaries and résumé highlights shown here, including work experience, skills, education, and certifications."
    : "Posso responder com base nos seis projetos e destaques do currículo exibidos aqui, incluindo experiência, habilidades, formação e certificações.";
}

function PortfolioChat({ language, t }: { language: Language; t: typeof copy[Language] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, role: "bot", text: t.chatIntro }]);

  useEffect(() => {
    setMessages([{ id: 0, role: "bot", text: t.chatIntro }]);
    setShowSuggestions(true);
    setQuestion("");
  }, [language, t.chatIntro]);

  useEffect(() => {
    if (isOpen && contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
  }, [isOpen, messages]);

  function ask(text: string) {
    const cleanText = text.trim();
    if (!cleanText) return;
    setMessages((current) => [...current, { id: current.length, role: "user", text: cleanText }, { id: current.length + 1, role: "bot", text: getAnswer(cleanText, language) }]);
    setQuestion("");
    setShowSuggestions(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  function onPanelKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") setIsOpen(false);
  }

  return (
    <aside className="assistant" aria-label={t.guideTitle}>
      <button className="assistant-launcher" aria-expanded={isOpen} aria-controls="chat-panel" onClick={() => setIsOpen((open) => !open)}>
        <span className="launcher-icon">✳</span><span className="launcher-copy"><b>{t.askAboutWork}</b><small>{t.guideDemo}</small></span><span className="launcher-indicator" />
      </button>
      <section className="chat-panel" id="chat-panel" aria-label={t.guideTitle} hidden={!isOpen} onKeyDown={onPanelKeyDown}>
        <header className="chat-header"><div className="chat-avatar">R<span /></div><div><b>{t.guideTitle}</b><small><span /> {t.demoNotes}</small></div><button className="chat-close" aria-label={language === "en" ? "Close chat" : "Fechar chat"} onClick={() => setIsOpen(false)}>×</button></header>
        <div className="chat-content" aria-live="polite" ref={contentRef}><div className="chat-date">{t.chatDate}</div>
          {messages.map((message) => <div className={`message message-${message.role}`} key={message.id}>{message.text}</div>)}
          {showSuggestions && <><div className="suggestion-label">{t.tryAsking}</div><div className="suggestions">{suggestionKeys.map((key) => <button key={key} onClick={() => ask(t[key])}>{t[key]}</button>)}</div></>}
        </div>
        <form className="chat-form" onSubmit={submit}><label className="visually-hidden" htmlFor="chat-input">{t.askAboutWork}</label><input id="chat-input" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t.chatPlaceholder} autoComplete="off" maxLength={240} /><button type="submit" aria-label={t.sendMessage}><span>↑</span></button></form>
        <div className="chat-disclaimer">{t.chatDisclaimer}</div>
      </section>
    </aside>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => readPreference("portfolio-language", ["en", "pt-BR"], "en"));
  const [theme, setTheme] = useState<Theme>(() => readPreference("portfolio-theme", ["light", "dark"], "light"));
  const t = copy[language];
  const resume = resumeContent[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Raniel Sobrinho — Software Portfolio" : "Raniel Sobrinho — Portfólio de Software";
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.metaDescription);
    try { window.localStorage.setItem("portfolio-language", language); } catch { /* Preferences remain active for this visit. */ }
  }, [language]);

  useEffect(() => {
    try { window.localStorage.setItem("portfolio-theme", theme); } catch { /* Preferences remain active for this visit. */ }
  }, [theme]);

  function toggleLanguage() {
    setLanguage((current) => current === "en" ? "pt-BR" : "en");
  }

  function toggleTheme() {
    setTheme((current) => current === "light" ? "dark" : "light");
  }

  return (
    <div className="site" data-theme={theme}>
      <div className="shell">
        <header className="topbar">
          <a className="wordmark" href="#top" aria-label={language === "en" ? "Raniel Sobrinho home" : "Início de Raniel Sobrinho"}><span className="mark">R</span><span>Raniel Sobrinho</span></a>
          <nav aria-label={language === "en" ? "Main navigation" : "Navegação principal"}><a href="#work">{t.navWork}</a><a href="#experience">{t.navExperience}</a><a href="#about">{t.navAbout}</a><a href="#contact">{t.navContact}</a></nav>
          <div className="header-controls">
            <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "light" ? t.themeToDark : t.themeToLight} aria-pressed={theme === "dark"}><span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span> {theme === "light" ? t.themeDark : t.themeLight}</button>
            <button className="language-toggle" onClick={toggleLanguage} aria-label={language === "en" ? t.languageToPortuguese : t.languageToEnglish}>{language === "en" ? "PT-BR" : "ENG"}</button>
            <span className="availability"><span /> {t.availability}</span>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> {t.eyebrow}</p><h1>{t.heroFirst}<br /><em>{t.heroSecond}</em></h1><p className="intro">{t.intro}</p>
              <div className="hero-actions"><a className="button button-dark" href="#work">{t.exploreWork}</a><a className="text-link" href="#about">{t.aboutPortfolio}</a><a className="text-link resume-download-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">{t.downloadResume}</a></div>
            </div>
            <div className="hero-art" aria-label={language === "en" ? "Abstract illustration of connected ideas" : "Ilustração abstrata de ideias conectadas"} role="img"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-core"><span>R</span><i /></div><div className="art-node node-one"><b>01</b><span>{language === "en" ? "IDEA" : "IDEIA"}</span></div><div className="art-node node-two"><b>02</b><span>{language === "en" ? "BUILD" : "CRIAR"}</span></div><div className="art-node node-three"><b>03</b><span>{language === "en" ? "REFINE" : "REFINAR"}</span></div><span className="art-caption">{t.artMake}<br />{t.artMatter}</span><span className="art-coordinate">3°43' S · 38°31' W</span></div>
            <div className="hero-foot"><span>{t.independent}</span><span>{t.fortaleza}</span><span>{t.scroll}</span></div>
          </section>

          <section className="impact-section" aria-labelledby="impact-title">
            <div className="impact-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> {resume.impactEyebrow}</p><h2 id="impact-title">{resume.impactTitle.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h2></div><p>{resume.impactSummary}</p></div>
            <div className="impact-grid">{resume.metrics.map((metric) => <article className="impact-card" key={metric.value}><strong>{metric.value}</strong><span>{metric.label}</span><small>{metric.note}</small></article>)}</div>
          </section>

          <section className="work-section" id="work"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> {t.selection}</p><h2>{t.sectionFirst}<br /><em>{t.sectionSecond}</em></h2></div><p className="section-note">{t.sectionNote}</p></div>
            <div className="project-list">{projects.map((project, index) => <ProjectCard key={project.id} project={project} language={language} t={t} index={index} />)}</div><p className="work-footnote"><span>+</span> {t.moreProjects}</p>
          </section>

          <section className="experience-section" id="experience" aria-labelledby="experience-title">
            <div className="section-heading experience-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> {resume.experienceEyebrow}</p><h2 id="experience-title">{resume.experienceTitle.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h2></div><p className="section-note">{resume.experienceSummary}</p></div>
            <div className="career-list">{resume.roles.map((role) => <article className="career-entry" key={role.role}><div className="career-meta"><span>{role.period}</span><small>{role.location}</small></div><div className="career-detail"><p className="career-company">{role.company}</p><h3>{role.role}</h3><ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div>
          </section>

          <section className="profile-details" aria-label={resume.skillsTitle}>
            <div className="skills-panel"><p className="eyebrow"><span className="eyebrow-line" /> {resume.skillsEyebrow}</p><h2>{resume.skillsTitle.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h2><div className="skill-groups">{resume.skills.map((group) => <div className="skill-group" key={group.category}><h3>{group.category}</h3><div className="tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div>
            <aside className="credentials-panel"><div className="credential-block"><p className="eyebrow"><span className="eyebrow-line" /> {resume.educationTitle}</p><h3>{resume.education}</h3><p>{resume.educationDetail}</p></div><div className="credential-block"><p className="eyebrow"><span className="eyebrow-line" /> {resume.certificationsTitle}</p><ul>{resume.certifications.map((certificate) => <li key={certificate}>{certificate}</li>)}</ul></div><div className="credential-block"><p className="eyebrow"><span className="eyebrow-line" /> {resume.languagesTitle}</p><p>{resume.languages}</p></div></aside>
          </section>

          <section className="about-section" id="about"><div className="about-label"><p className="eyebrow"><span className="eyebrow-line" /> {t.aboutLabel}</p><span className="about-stamp">{t.stamp}<br />{t.stampSecond}</span></div><div className="about-copy"><h2>{t.aboutFirst}<br /><em>{t.aboutSecond}</em></h2><p>{t.aboutPara1}</p><p>{t.aboutPara2}</p><a className="text-link" href="#contact">{t.getInTouch}</a></div><div className="about-aside"><span className="aside-number">01—06</span><span className="aside-note">{t.projectAside.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</span><span className="aside-mark">✳</span></div></section>

          <section className="contact-section" id="contact"><div><p className="eyebrow"><span className="eyebrow-line" /> {t.nextUp}</p><h2>{t.contactFirst}<br />{t.contactSecond} <em>{t.contactEmphasis}</em></h2></div><div className="contact-aside"><p>{t.contactText}</p><span>{language === "en" ? "FORTALEZA · BRAZIL" : "FORTALEZA · BRASIL"}</span><div className="contact-links"><a href={`mailto:${emailAddress}`}>{t.email}</a><a href={linkedInUrl} target="_blank" rel="noopener noreferrer">{t.linkedin}</a><a className="resume-download-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">{t.downloadResume}</a></div></div></section>
        </main>

        <footer className="footer"><a className="wordmark" href="#top"><span className="mark">R</span><span>Raniel Sobrinho</span></a><span>{t.footer} · 2026</span><a href="#top">{t.backToTop}</a></footer>
      </div>
      <PortfolioChat language={language} t={t} />
    </div>
  );
}
