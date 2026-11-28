import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.mecheyev.xyz/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
