import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // /request/success is kept out of search by its noindex tag, which Google
    // can only see if crawling it is allowed.
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://buddybridge.us/sitemap.xml",
  };
}
