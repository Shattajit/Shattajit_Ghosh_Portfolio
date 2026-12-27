using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class SkillsData
{
    public static List<SkillCategory> GetAll() => new()
    {
        new("Languages", new List<string> { "C#", "Python", "C++", "JavaScript", "TypeScript", "Java (Basic)" }),
        new("Frameworks & Technologies", new List<string>
        {
            "ASP.NET Core", "EF Core", "Dapper", "MediatR", "Hangfire", "Node.js", "Express.js",
            "React.js", "Next.js", "FastAPI", "GraphQL", "Microservices", "Clean Architecture",
            "Git", "Linux", "Docker"
        }),
        new("Databases", new List<string> { "PostgreSQL", "MySQL", "MongoDB", "Redis" }),
        new("Security & Reliability", new List<string>
        {
            "OAuth 2.0 / OIDC", "JWT Sessions", "Rate Limiting", "Polly", "Transactional Outbox"
        }),
        new("DevOps & Quality", new List<string>
        {
            "Bitbucket Pipelines", "SonarQube", "Jira", "Unit & Integration Tests"
        })
    };
}
