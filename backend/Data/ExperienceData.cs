using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class ExperienceData
{
    public static List<ExperienceEntry> GetAll() => new()
    {
        new(
            Role: "Software Engineer 1",
            Organization: "Brain Station 23",
            OrganizationUrl: "https://brainstation-23.com",
            Period: "Jan 2027 — Present",
            Badge: null,
            Projects: new List<ProjectHighlight>()),
        new(
            Role: "Software Engineer 1",
            Organization: "Astha IT",
            OrganizationUrl: "https://asthait.com",
            Period: "Sep 2025 — Dec 2026",
            Badge: "Q1 \"Game Changer\" Award — top-performing engineer of the quarter",
            Projects: new List<ProjectHighlight>
            {
                new(
                    Title: "Docomate.AI",
                    Stack: "ASP.NET Core · Next.js · TypeScript · REST API · OpenAI API · LlamaIndex · Polly · Prompt Engineering",
                    Bullets: new List<string>
                    {
                        "**Guided project wizard:** built an **AI-assisted wizard** that turns a sample document into a runnable workflow, with agent-suggested steps, dynamically chosen settings screens, and a test run on a draft project before activation, behind a feature flag.",
                        "**AI transliteration:** integrated an OpenAI-powered backend service that accurately transliterates application text into Bangla.",
                        "**Single sign-on:** implemented Google and Microsoft **OAuth 2.0** using the Factory pattern to pick the provider client and the Strategy pattern for each auth flow, so new providers plug in easily; moved the token exchange from frontend to backend so provider secrets never reach the browser.",
                        "**Account-takeover protection:** linked accounts only on proven email ownership (nOAuth guard), refused unverified signups, made OTP use and attempts atomic, and gave social login its own rate-limit partition.",
                        "**Reliable email delivery:** built a durable notification service with priority queues, retries, and a **transactional outbox** that sends mail only after the DB commit; added dead-letter replay by priority and expiry and encrypted queued bodies; moved OTP, invitation, and workflow emails onto it.",
                        "**Security & quality:** added an auth audit log with a platform-admin query endpoint, locked down CORS and production Swagger, and covered email, identity, and audit flows with unit and integration tests.",
                        "**Frontend:** paginated the executions' files tab beyond its 100-item cap, memoized the workflow builder, and improved keyboard and screen-reader accessibility.",
                        "**Template engine:** built a **LlamaParse-based engine** that extracts content and structure from uploaded documents and maps them into reusable templates for automated processing.",
                        "**Extensible pipeline:** designed document processing with the **Strategy pattern**, routing PDF, Excel, and CSV files to independently testable extractors so new formats need no changes to existing code."
                    }),
                new(
                    Title: "Bengal Airlift Dashboard",
                    Stack: "ASP.NET Core 9 · EF Core · Dapper · GraphQL (Hot Chocolate) · Hangfire · PostgreSQL · Polly · Redis",
                    Bullets: new List<string>
                    {
                        "**Ownership:** took over in the final phase and worked **directly with clients** to design and deliver Airbyte-synced reports displayed in dashboards.",
                        "**Faster reports:** parallelized **8 report services**, bounded DB connections with SemaphoreSlim and a DbContextFactory, and added Polly timeouts so one slow cluster no longer breaks all-cluster reports.",
                        "**Financial reporting:** wrote PostgreSQL queries combining general-ledger and budget data to compute revenue, gross profit, expenses, and net profit before tax; added the Ace Group cluster, a monthly exchange-rate (ROE) manager with a sync gate, Account Receivable reports, and Agro overhead-cost reports.",
                        "**File processing:** refactored uploads to support multi-sheet Excel and CSV with header validation, cancellation tokens, and template download; built upload/download endpoints and **scheduled report generation** with Hangfire.",
                        "**GraphQL:** optimized resolvers for multi-SBU queries and implemented services for all **8 business clusters (25 SBUs)** with extended ledger update logic.",
                        "**Security fixes:** closed a SQL-injection vulnerability in the shared Dapper repository, and fixed multi-device logout by moving from one per-user token column to a one-to-many **refresh-token table**, so each device has its own revocable session.",
                        "**Testing flexibility:** added manual data import and query handling that supports both mock and real data.",
                        "**Admin:** added admin password management and permission-cache invalidation on role changes."
                    }),
                new(
                    Title: "Pantry — Project Lead",
                    Stack: "ASP.NET Core MVC · Microservices · Bitbucket Pipelines · SonarQube · Production",
                    Bullets: new List<string>
                    {
                        "**Leadership:** led technical decisions, conducted code reviews, mentored junior engineers, and collaborated with cross-functional teams to ensure timely and quality releases.",
                        "**Release process:** used Jira, Bitbucket pull-request workflows, and CI/CD pipelines to ship through UAT and production; added AI pull-request reviewer/approver agents and SonarQube analysis for staging.",
                        "**Pickup ordering:** showed only available time slots and blocked browsing and cart once a distribution day hit capacity, with an **admin-editable notice** replacing a confusing checkout-time failure.",
                        "**Invoice reports:** built a date-range report that prints all dry-goods orders together, and composition-based filtering that splits orders into independent PDF batches (tagged-only vs. standard), removing manual staff sorting across **200–500 orders per distribution day**.",
                        "**Email Blast:** built client communications with recipient groups (including never-ordered customers), fault-tolerant per-recipient sending, and validation that blocks empty sends or sends with no recipients.",
                        "**Admin panel:** added **role management** (client ⇄ admin switching), category management, super-admin password reset, and stricter cart/order validation rules."
                    }),
                new(
                    Title: "Buyer Bridge (FFL)",
                    Stack: "ASP.NET Core · MediatR · Hangfire · OpenAI API",
                    Bullets: new List<string>
                    {
                        "**AI maintenance:** migrated purchase-order PDF extraction off a deprecated OpenAI model to a supported one, keeping order ingestion running through the model's retirement."
                    })
            }),
        new(
            Role: "Software Engineering Intern",
            Organization: "Astha IT",
            OrganizationUrl: "https://asthait.com",
            Period: "Jun 2025 — Sep 2025",
            Badge: null,
            Projects: new List<ProjectHighlight>
            {
                new(
                    Title: "Docomate.AI",
                    Stack: "ASP.NET Core 9 · REST API · EF Core · Dapper",
                    Bullets: new List<string>
                    {
                        "Contributed to a **Clean Architecture** ASP.NET Core API using EF Core and Dapper.",
                        "Migrated filtering logic to Dapper, added date-range and template-name filters, and **resolved email notification issues**."
                    })
            })
    };
}
