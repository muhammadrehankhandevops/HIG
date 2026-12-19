import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// No robots.txt existed before: everything stays crawlable, the form endpoint is excluded.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
