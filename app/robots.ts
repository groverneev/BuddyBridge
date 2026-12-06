import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/request/success"] },
    sitemap: "https://buddybridge.us/sitemap.xml",
  };
}
