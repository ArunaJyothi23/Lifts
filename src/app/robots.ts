import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visionlifts.in";
  const disallowed = ["/admin/", "/portal/", "/api/", "/login"];

  const aiAgents = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "PerplexityBot",
    "Perplexity-User",
    "ClaudeBot",
    "anthropic-ai",
    "Google-Extended",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "cohere-ai",
    "CCBot",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: disallowed,
      },
      ...aiAgents.map((agent) => ({
        userAgent: agent,
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: disallowed,
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
