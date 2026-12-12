import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visionlifts.in";
  const currentDate = new Date().toISOString();

  const routes: {
    path: string;
    priority: number;
    changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  }[] = [
    { path: "", priority: 1.0, changeFrequency: "daily" },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/sl-series", priority: 0.9, changeFrequency: "weekly" },
    { path: "/vl-series", priority: 0.9, changeFrequency: "weekly" },
    { path: "/rmg-series", priority: 0.9, changeFrequency: "weekly" },
    { path: "/cabins-finishes", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/production-hub", priority: 0.9, changeFrequency: "weekly" },
    { path: "/telangana-network", priority: 0.85, changeFrequency: "daily" },
    { path: "/contact", priority: 0.85, changeFrequency: "weekly" },
    { path: "/book-survey", priority: 0.85, changeFrequency: "weekly" },
    { path: "/quote-request", priority: 0.85, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/safety-technology", priority: 0.75, changeFrequency: "monthly" },
    { path: "/b2b-enquiry", priority: 0.75, changeFrequency: "monthly" },
    { path: "/service-request", priority: 0.75, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.5, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: currentDate,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

