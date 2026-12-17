import { PortfolioResponse } from "./types";

// Used only if the ASP.NET Core API is unreachable, so the site still renders.
// Keep in sync with backend/Data/*.cs.
export const fallbackPortfolioData: PortfolioResponse = {
  about: {
    paragraphs: [
      "I'm a Software Engineer at **Brain Station 23** in Dhaka. At **Astha IT**, I built **ASP.NET Core** backends and full-stack features — from AI-integrated document pipelines and a guided project wizard to production dashboards used by real business clients. I care about clean architecture, pragmatic design patterns, and shipping code that's easy for the next engineer to extend.",
      "Before my career in industry, I spent years sharpening problem-solving fundamentals through competitive programming — **2200+ problems solved** across Codeforces (**Expert**), CodeChef, LeetCode, SPOJ and HackerRank, and multiple national-level ICPC/IUPC contests. That background shapes how I approach engineering: reduce a messy problem to its core, then build the simplest correct solution.",
      "I graduated with a **BSc in Computer Science & Engineering** from Jagannath University in 2024.",
    ],
    stats: [
      { value: "2200+", label: "Problems Solved" },
      { value: "10+", label: "National Contests" },
      { value: "4", label: "Production Projects" },
      { value: "1645", label: "Codeforces Max Rating (Expert)" },
    ],
  },
  experience: [
    {
      role: "Software Engineer 1",
      organization: "Brain Station 23",
      organizationUrl: "https://brainstation-23.com",
      period: "Jan 2027 — Present",
      badge: null,
      projects: [],
    },
    {
      role: "Software Engineer 1",
      organization: "Astha IT",
      organizationUrl: "https://asthait.com",
      period: "Sep 2025 — Dec 2026",
      badge: 'Q1 "Game Changer" Award — top-performing engineer of the quarter',
      projects: [
        {
          title: "Docomate.AI",
          stack:
            "ASP.NET Core · Next.js · TypeScript · REST API · OpenAI API · LlamaIndex · Polly · Prompt Engineering",
          bullets: [
            "**Guided project wizard:** built an **AI-assisted wizard** that turns a sample document into a runnable workflow, with agent-suggested steps, dynamically chosen settings screens, and a test run on a draft project before activation, behind a feature flag.",
            "**AI transliteration:** integrated an OpenAI-powered backend service that accurately transliterates application text into Bangla.",
            "**Single sign-on:** implemented Google and Microsoft **OAuth 2.0** using the Factory pattern to pick the provider client and the Strategy pattern for each auth flow, so new providers plug in easily; moved the token exchange from frontend to backend so provider secrets never reach the browser.",
            "**Account-takeover protection:** linked accounts only on proven email ownership (nOAuth guard), refused unverified signups, made OTP use and attempts atomic, and gave social login its own rate-limit partition.",
            "**Reliable email delivery:** built a durable notification service with priority queues, retries, and a **transactional outbox** that sends mail only after the DB commit; added dead-letter replay by priority and expiry and encrypted queued bodies; moved OTP, invitation, and workflow emails onto it.",
            "**Security & quality:** added an auth audit log with a platform-admin query endpoint, locked down CORS and production Swagger, and covered email, identity, and audit flows with unit and integration tests.",
            "**Frontend:** paginated the executions' files tab beyond its 100-item cap, memoized the workflow builder, and improved keyboard and screen-reader accessibility.",
            "**Template engine:** built a **LlamaParse-based engine** that extracts content and structure from uploaded documents and maps them into reusable templates for automated processing.",
            "**Extensible pipeline:** designed document processing with the **Strategy pattern**, routing PDF, Excel, and CSV files to independently testable extractors so new formats need no changes to existing code.",
          ],
        },
        {
          title: "Bengal Airlift Dashboard",
          stack:
            "ASP.NET Core 9 · EF Core · Dapper · GraphQL (Hot Chocolate) · Hangfire · PostgreSQL · Polly · Redis",
          bullets: [
            "**Ownership:** took over in the final phase and worked **directly with clients** to design and deliver Airbyte-synced reports displayed in dashboards.",
            "**Faster reports:** parallelized **8 report services**, bounded DB connections with SemaphoreSlim and a DbContextFactory, and added Polly timeouts so one slow cluster no longer breaks all-cluster reports.",
            "**Financial reporting:** wrote PostgreSQL queries combining general-ledger and budget data to compute revenue, gross profit, expenses, and net profit before tax; added the Ace Group cluster, a monthly exchange-rate (ROE) manager with a sync gate, Account Receivable reports, and Agro overhead-cost reports.",
            "**File processing:** refactored uploads to support multi-sheet Excel and CSV with header validation, cancellation tokens, and template download; built upload/download endpoints and **scheduled report generation** with Hangfire.",
            "**GraphQL:** optimized resolvers for multi-SBU queries and implemented services for all **8 business clusters (25 SBUs)** with extended ledger update logic.",
            "**Security fixes:** closed a SQL-injection vulnerability in the shared Dapper repository, and fixed multi-device logout by moving from one per-user token column to a one-to-many **refresh-token table**, so each device has its own revocable session.",
            "**Testing flexibility:** added manual data import and query handling that supports both mock and real data.",
            "**Admin:** added admin password management and permission-cache invalidation on role changes.",
          ],
        },
        {
          title: "Pantry — Project Lead",
          stack:
            "ASP.NET Core MVC · Microservices · Bitbucket Pipelines · SonarQube · Production",
          bullets: [
            "**Leadership:** led technical decisions, conducted code reviews, mentored junior engineers, and collaborated with cross-functional teams to ensure timely and quality releases.",
            "**Release process:** used Jira, Bitbucket pull-request workflows, and CI/CD pipelines to ship through UAT and production; added AI pull-request reviewer/approver agents and SonarQube analysis for staging.",
            "**Pickup ordering:** showed only available time slots and blocked browsing and cart once a distribution day hit capacity, with an **admin-editable notice** replacing a confusing checkout-time failure.",
            "**Invoice reports:** built a date-range report that prints all dry-goods orders together, and composition-based filtering that splits orders into independent PDF batches (tagged-only vs. standard), removing manual staff sorting across **200–500 orders per distribution day**.",
            "**Email Blast:** built client communications with recipient groups (including never-ordered customers), fault-tolerant per-recipient sending, and validation that blocks empty sends or sends with no recipients.",
            "**Admin panel:** added **role management** (client ⇄ admin switching), category management, super-admin password reset, and stricter cart/order validation rules.",
          ],
        },
        {
          title: "Buyer Bridge (FFL)",
          stack: "ASP.NET Core · MediatR · Hangfire · OpenAI API",
          bullets: [
            "**AI maintenance:** migrated purchase-order PDF extraction off a deprecated OpenAI model to a supported one, keeping order ingestion running through the model's retirement.",
          ],
        },
      ],
    },
    {
      role: "Software Engineering Intern",
      organization: "Astha IT",
      organizationUrl: "https://asthait.com",
      period: "Jun 2025 — Sep 2025",
      badge: null,
      projects: [
        {
          title: "Docomate.AI",
          stack: "ASP.NET Core 9 · REST API · EF Core · Dapper",
          bullets: [
            "Contributed to a **Clean Architecture** ASP.NET Core API using EF Core and Dapper.",
            "Migrated filtering logic to Dapper, added date-range and template-name filters, and **resolved email notification issues**.",
          ],
        },
      ],
    },
  ],
  personalProjects: [
    {
      title: "API Gateway & Distributed Rate Limiter",
      subtitle: "YARP gateway with Redis-backed rate limiting",
      description:
        "ASP.NET Core + YARP gateway with two interchangeable Redis-backed rate limiters (sliding window and token bucket) via the Strategy pattern, Polly retry/circuit-breaker resilience, and a live Next.js dashboard. Two gateway replicas share one Redis to prove the limiting is truly distributed.",
      technologies: ["ASP.NET Core", "YARP", "Redis", "Polly", "Next.js", "Docker", "OpenTelemetry"],
      repoUrl: "https://github.com/Shattajit/API-Gateway-Distributed-Rate-Limiter",
    },
    {
      title: "Notebook.AI",
      subtitle: "Private RAG Research Notebook",
      description:
        "Answers questions only from your own uploaded documents, with citations that open the exact page or passage. Hybrid retrieval, streaming chat, and a pipeline inspector that shows how each answer is built.",
      technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
      repoUrl: "https://github.com/Shattajit/Notebook.AI",
    },
    {
      title: "Omnitrix",
      subtitle: "MERN Stack E-commerce System",
      description:
        "Full e-commerce platform with product browsing, cart management, and order processing.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      repoUrl: "https://github.com/Shattajit/Omnitrix/tree/master",
    },
    {
      title: "Smart Attendance System",
      subtitle: "ML/DL-based Thesis Project",
      description:
        "Real-time attendance monitoring system built using machine learning and deep learning techniques.",
      technologies: ["Python", "Machine Learning", "Deep Learning"],
      repoUrl: "https://github.com/Shattajit/Thesis_based_project",
    },
  ],
  skills: [
    { title: "Languages", items: ["C#", "C++", "JavaScript", "TypeScript", "Java (Basic)"] },
    {
      title: "Frameworks & Technologies",
      items: [
        "ASP.NET Core",
        "EF Core",
        "Dapper",
        "MediatR",
        "Hangfire",
        "Node.js",
        "Express.js",
        "React.js",
        "Next.js",
        "GraphQL",
        "Microservices",
        "Clean Architecture",
        "Git",
        "Linux",
        "Docker",
      ],
    },
    { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
    {
      title: "Security & Reliability",
      items: ["OAuth 2.0 / OIDC", "JWT Sessions", "Rate Limiting", "Polly", "Transactional Outbox"],
    },
    {
      title: "DevOps & Quality",
      items: ["Bitbucket Pipelines", "SonarQube", "Jira", "Unit & Integration Tests"],
    },
  ],
  achievements: [
    {
      name: "JnU CSE Sports Carnival Programming Contest 2023",
      result: "2nd",
      url: "https://vjudge.net/contest/594718##rank",
    },
    {
      name: "JnU Intra Department Programming Contest 2022",
      result: "4th",
      url: "https://toph.co/contests/training/2cbypdx/standings",
    },
    {
      name: "UITS IUPC 2022",
      result: "11th",
      url: "https://vjudge.net/contest/538028##rank",
    },
    {
      name: "AUST IUPC 2022",
      result: "46th",
      url: null,
    },
    {
      name: "CoU-BRACNet Inter University Programming Contest 2023",
      result: "46th",
      url: "https://toph.co/c/cou-bracnet-inter-university-2023/standings",
    },
    {
      name: "BUET IUPC 2022 & 2023 (JnU_ABC)",
      result: "49th",
      url: "https://toph.co/c/buet-inter-university-2023/standings",
    },
    {
      name: "SEC Inter University Junior Programming Contest 2022",
      result: "54th",
      url: "https://toph.co/c/sec-inter-university-junior-2022/standings",
    },
    {
      name: "SUST IUPC 2023 (JnU_DholaiKhalBois)",
      result: "76th",
      url: "https://toph.co/c/sust-inter-university-2023/standings",
    },
    {
      name: "ICPC Asia Dhaka Regional Contest 2022",
      result: "102nd",
      url: "https://icpc.global/private/person/489583/ICPCID",
    },
    {
      name: "IEEEXtreme 17.0",
      result: "740th Global · 4th BD",
      url: "https://csacademy.com/contest/ieeextreme17/scoreboard/",
    },
    {
      name: "Codeforces",
      result: "Expert · Max 1645",
      url: "https://codeforces.com/profile/ShattajiT_",
    },
  ],
  competitiveStats: [
    { value: "2200+", label: "Problems Solved" },
    { value: "10+", label: "National Contests" },
    { value: "1645", label: "Max CF Rating" },
    { value: "4th BD", label: "IEEEXtreme 17.0" },
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      url: null,
      status: "In progress · exam planned Feb 2027",
    },
    {
      name: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      url: "https://www.hackerrank.com/certificates/49bd331707b1",
      status: null,
    },
    {
      name: "SQL (Intermediate)",
      issuer: "HackerRank",
      url: "https://www.hackerrank.com/certificates/ed7fb00f5b2d",
      status: null,
    },
    {
      name: "Claude Platform 101",
      issuer: "Anthropic Academy",
      url: "https://academy.claude.com/badges/8e40c041-5c5b-403b-80eb-41c20310dc06",
      status: null,
    },
    {
      name: "Claude Code 101",
      issuer: "Anthropic Academy",
      url: "https://academy.claude.com/badges/9cdef26e-5a70-4cad-ae3c-397ce60527ea",
      status: null,
    },
    {
      name: "AI Fluency for Builders",
      issuer: "Anthropic Academy",
      url: "https://academy.claude.com/badges/f1b5bb6c-ae44-4cc4-a2dc-71a55becabbf",
      status: null,
    },
  ],
  education: [
    {
      institution: "Jagannath University",
      degree: "BSc, Computer Science & Engineering",
      period: "Jan 2019 — Oct 2024",
      coursework:
        "Object-Oriented Programming, Data Structures & Algorithms, DBMS, Computer Networking, Operating Systems, Machine Learning.",
    },
  ],
};
