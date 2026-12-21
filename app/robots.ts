import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Crawler groups from Hig_Writes_Robots_TXT_User_Agents.docx. Each agent gets its own group
// with identical rules. /admin is reserved by the client's document (no such route exists yet);
// /api/ is the contact-form endpoint. robots.txt is not access control.
const CRAWLERS = ["Googlebot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "*"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/admin", "/api/"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
