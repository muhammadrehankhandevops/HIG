import type { MetadataRoute } from "next";
import { LEGAL_PAGES_APPROVED, canonicalUrl, legalRoutes, publicRoutes } from "@/lib/seo";

/** One entry per published, indexable page, using exactly the canonical URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: readonly string[] = LEGAL_PAGES_APPROVED
    ? [...publicRoutes, ...legalRoutes]
    : publicRoutes;
  return routes.map((path) => ({ url: canonicalUrl(path) }));
}
