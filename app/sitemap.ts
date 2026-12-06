import type { MetadataRoute } from "next";

const SITE_URL = "https://buddybridge.us";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/helpers", 0.9],
    ["/walk-with-buddy", 0.8],
    ["/volunteer/signup", 0.8],
    ["/about", 0.6],
    ["/our-story", 0.6],
    ["/contact", 0.5],
    ["/pilot", 0.5],
    ["/conduct", 0.4],
  ];
  return pages.map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
