# Raniel Sobrinho — Backend Software Engineer

**Node.js · TypeScript · PostgreSQL · Messaging · Distributed Systems**

Backend-focused software engineer based in Fortaleza, Brazil, with **5 years of experience** building SaaS products, integrations, and distributed systems. Currently a Software Engineer at G4Flex, working across multi-tenant services, messaging workflows, and product delivery.

[LinkedIn](https://www.linkedin.com/in/raniel-sobrinho-1b249514b/) · [Email](mailto:ranielsobrinho.dev@gmail.com) · [Download résumé](https://drive.google.com/file/d/1FfaRDUqnmvsMPdJx-MHNEXa2zEt5XSbY/view?usp=sharing)

## Career highlights

- Built multi-tenant middleware for Meta’s Facebook and Instagram APIs, used by nearly 20 customers and processing an average of **7,533 messages per day**.
- Helped reduce customer account activation from months to **as little as 24 hours**.
- Contributed to an omnichannel CRM whose implementation helped G4Flex close contracts with more than 20 customers.
- Refactored a chatbot dialogue service, reducing IBM bot dependency and an estimated **R$25,000 in monthly costs**.
- Implemented resilient asynchronous workflows with BullMQ and RabbitMQ, including retries and dead-letter queues.

## Experience

### G4Flex Business & Services — Software Engineer

**January 2023–Present · Fortaleza, Brazil**

Backend services and integrations for omnichannel SaaS products. Work includes Meta APIs, enterprise SMS providers, event-driven processing, Kubernetes deployments, and observability with Prometheus and Grafana.

### G4Flex Business & Services — Software Engineer Intern

**November 2021–January 2023 · Fortaleza, Brazil**

Contributed to the company’s native CRM from its early stages, across backend services and React features, and integrated it with the FlexUC omnichannel platform. Promoted to Software Engineer in January 2023.

## Selected projects

| Project | What it does | Stack |
| --- | --- | --- |
| [Barbershop MVP](https://github.com/ranielsobrinho/barbershop-mvp) | Online booking and administration for a real barbershop client, with a public booking flow, staff panel, and configurable WhatsApp notifications. | React, TypeScript, Fastify, PostgreSQL, Prisma, gRPC |
| [RanGPT](https://github.com/ranielsobrinho/llm-chat) | Streaming AI chat app with conversation history. | React, TypeScript, Fastify, MongoDB, OpenAI API |
| [Atende IA](https://github.com/ranielsobrinho/atende-ia) | Brazilian Portuguese voice reception prototype for clinics. | Fastify, Python, React Flow, PostgreSQL |
| [Pre-Wedding Service](https://github.com/ranielsobrinho/pre-wedding-service) | Schedules WhatsApp messages through ZapsterAPI with queue-backed processing. | Node.js, TypeScript, Express, Bull, Redis |
| [Dorper Moda](https://github.com/ranielsobrinho/dorper-moda) | Retail management app for inventory, sales, and clients. | React, Node.js, TypeScript, Express, MongoDB |
| Meetnote | Local-first Linux meeting recorder with transcription and local summaries. | Python, SQLite, whisper.cpp, Ollama |

## Technical toolkit

- **Backend:** Node.js, TypeScript, Express, Fastify, REST APIs, microservices, Clean Architecture, TDD
- **Messaging and systems:** BullMQ, RabbitMQ, event-driven architecture, multi-tenant SaaS, gRPC
- **Data:** PostgreSQL, MongoDB, Redis
- **Cloud and operations:** AWS (S3, RDS, ECS/EKS), Docker, Kubernetes, Prometheus, Grafana, OpenTelemetry, Jaeger, CI/CD
- **Frontend:** React, Redux, Vite, Tailwind CSS
- **Languages:** Portuguese (native), English (advanced)

## Education and certifications

- **Systems Analysis and Development**, Multiversa — in progress, expected 2027
- Claude Academy: Claude Code 101 (2026)
- NestJS Microservices
- NodeJS Pro: Advanced Streams, Design Patterns & Performance
- React Front to Back (2022)

## Run the portfolio locally

Requirements: Node.js 24 and pnpm 11.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Create and preview the production build:

```bash
pnpm build
pnpm preview
```

The portfolio is built with React, TypeScript, and Vite. It supports English and Brazilian Portuguese, remembers the selected language and color theme in the browser, and includes a small project and experience guide. The guide uses curated local summaries; it is a demo and is not connected to a live AI or RAG service.
