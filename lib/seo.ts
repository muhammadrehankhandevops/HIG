import type { Metadata } from "next";

/** Preferred production origin: HTTPS, no www. Canonicals always use it, even in local dev. */
export const SITE_URL = "https://higwrites.com";

/**
 * Final legal/privacy sign-off. While false, /privacy-policy and /terms-and-conditions
 * are `noindex` and are left out of sitemap.xml. Flip to true only after the required
 * legal and privacy confirmations are complete (see the outstanding-items list).
 */
export const LEGAL_PAGES_APPROVED = false;

/**
 * Absolute canonical URL for a route. No trailing slash except the homepage ("/").
 * Absolute on purpose: Next drops the root slash when it resolves "/" against metadataBase.
 */
export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** `metadata.alternates` for a page: one self-referencing canonical. */
export function canonicalFor(path: string): NonNullable<Metadata["alternates"]> {
  return { canonical: canonicalUrl(path) };
}

/** Indexable once approved; `noindex, follow` until then. */
export const legalRobots: Metadata["robots"] = LEGAL_PAGES_APPROVED
  ? { index: true, follow: true }
  : { index: false, follow: true };

/** Published, indexable pages (the sitemap + canonical set). app/sitemap.ts adds the blog posts, and the legal pages when approved. */
export const publicRoutes = [
  "/",
  "/about",
  "/books",
  "/blog",
  "/contact",
  "/the-little-tornado",
  "/no-true-secrets",
  "/beyond-the-visible",
  "/beyond-the-boundaries",
] as const;

export const legalRoutes = ["/privacy-policy", "/terms-and-conditions"] as const;
