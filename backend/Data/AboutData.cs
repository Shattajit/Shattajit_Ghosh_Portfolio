using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class AboutData
{
    public static AboutInfo GetInfo() => new(
        Paragraphs: new List<string>
        {
            "I'm a Software Engineer at **Brain Station 23** in Dhaka. At **Astha IT**, I built **ASP.NET Core** backends and full-stack features — from AI-integrated document pipelines and a guided project wizard to production dashboards used by real business clients. I care about clean architecture, pragmatic design patterns, and shipping code that's easy for the next engineer to extend.",
            "Before my career in industry, I spent years sharpening problem-solving fundamentals through competitive programming — **2200+ problems solved** across Codeforces (**Expert**), CodeChef, LeetCode, SPOJ and HackerRank, and multiple national-level ICPC/IUPC contests. That background shapes how I approach engineering: reduce a messy problem to its core, then build the simplest correct solution.",
            "I graduated with a **BSc in Computer Science & Engineering** from Jagannath University in 2024."
        },
        Stats: new List<Stat>
        {
            new("2200+", "Problems Solved"),
            new("10+", "National Contests"),
            new("4", "Production Projects"),
            new("1645", "Codeforces Max Rating (Expert)")
        });
}
