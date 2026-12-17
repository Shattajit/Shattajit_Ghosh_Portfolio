using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class ProjectsData
{
    public static List<PersonalProject> GetAll() => new()
    {
        new(
            Title: "API Gateway & Distributed Rate Limiter",
            Subtitle: "YARP gateway with Redis-backed rate limiting",
            Description: "ASP.NET Core + YARP gateway with two interchangeable Redis-backed rate limiters (sliding window and token bucket) via the Strategy pattern, Polly retry/circuit-breaker resilience, and a live Next.js dashboard. Two gateway replicas share one Redis to prove the limiting is truly distributed.",
            Technologies: new List<string> { "ASP.NET Core", "YARP", "Redis", "Polly", "Next.js", "Docker", "OpenTelemetry" },
            RepoUrl: "https://github.com/Shattajit/API-Gateway-Distributed-Rate-Limiter"),
        new(
            Title: "Notebook.AI",
            Subtitle: "Private RAG Research Notebook",
            Description: "Answers questions only from your own uploaded documents, with citations that open the exact page or passage. Hybrid retrieval, streaming chat, and a pipeline inspector that shows how each answer is built.",
            Technologies: new List<string> { "Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Docker" },
            RepoUrl: "https://github.com/Shattajit/Notebook.AI"),
        new(
            Title: "Omnitrix",
            Subtitle: "MERN Stack E-commerce System",
            Description: "Full e-commerce platform with product browsing, cart management, and order processing.",
            Technologies: new List<string> { "React", "Node.js", "Express", "MongoDB" },
            RepoUrl: "https://github.com/Shattajit/Omnitrix/tree/master"),
        new(
            Title: "Smart Attendance System",
            Subtitle: "ML/DL-based Thesis Project",
            Description: "Real-time attendance monitoring system built using machine learning and deep learning techniques.",
            Technologies: new List<string> { "Python", "Machine Learning", "Deep Learning" },
            RepoUrl: "https://github.com/Shattajit/Thesis_based_project")
    };
}
