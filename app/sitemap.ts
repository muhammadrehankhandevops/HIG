import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { listSitemapPosts } from "@/lib/blog/posts";
import { LEGAL_PAGES_APPROVED, canonicalUrl, legalRoutes, publicRoutes } from "@/lib/seo";

/** One entry per published, indexable page, using exactly the canonical URL. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // blog posts change without a new build
  const posts = await listSitemapPosts();
  const routes: readonly string[] = LEGAL_PAGES_APPROVED
    ? [...publicRoutes, ...legalRoutes]
    : publicRoutes;
  return [
    ...routes.map((path) => ({ url: canonicalUrl(path) })),
    ...posts.map((p) => ({ url: canonicalUrl(`/blog/${p.slug}`), lastModified: p.updatedAt })),
  ];
}
