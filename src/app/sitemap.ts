import { MetadataRoute } from "next";
import { loadIssue } from "@/lib/issue";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ishan.vryks.com";
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...loadIssue().features.map((f) => ({
      url: `${baseUrl}/feature/${f.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
