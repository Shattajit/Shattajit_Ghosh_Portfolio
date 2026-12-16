using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class CertificationsData
{
    public static List<Certification> GetAll() => new()
    {
        new(
            Name: "AWS Certified Solutions Architect – Associate",
            Issuer: "Amazon Web Services",
            Url: null,
            Status: "In progress · exam planned Feb 2027"),
        new(
            Name: "SQL (Intermediate)",
            Issuer: "HackerRank",
            Url: "https://www.hackerrank.com/certificates/ed7fb00f5b2d",
            Status: null),
        new(
            Name: "Problem Solving (Intermediate)",
            Issuer: "HackerRank",
            Url: "https://www.hackerrank.com/certificates/49bd331707b1",
            Status: null),
        new(
            Name: "Claude Platform 101",
            Issuer: "Anthropic Academy",
            Url: "https://academy.claude.com/badges/8e40c041-5c5b-403b-80eb-41c20310dc06",
            Status: null),
        new(
            Name: "Claude Code 101",
            Issuer: "Anthropic Academy",
            Url: "https://academy.claude.com/badges/9cdef26e-5a70-4cad-ae3c-397ce60527ea",
            Status: null),
        new(
            Name: "AI Fluency for Builders",
            Issuer: "Anthropic Academy",
            Url: "https://academy.claude.com/badges/f1b5bb6c-ae44-4cc4-a2dc-71a55becabbf",
            Status: null)
    };
}
