import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog/BlogCard";
import "@/components/blog/post-body.css";
import PageShell from "@/components/PageShell";
import WaveArt from "@/components/WaveArt";
import { formatDate } from "@/lib/blog/format";
import type { Post } from "@/lib/blog/posts";
import { getReadablePost } from "@/lib/blog/public";
import { canonicalFor, canonicalUrl } from "@/lib/seo";

// The whole page depends on the slug and must be fresh, so there is no useful static shell.
// proxy.ts has already answered 404 for unknown and unpublished posts.
export const instant = false;

const wrap = "px-[clamp(20px,5.5vw,56px)]";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getReadablePost(slug);
  if (!found) return { title: "Post not found — HIG", robots: { index: false } };

  const { post, live } = found;
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  const images = post.coverImage ? [{ url: canonicalUrl(post.coverImage), alt: post.coverAlt || post.title }] : undefined;
  return {
    title: `${title} — HIG`,
    description,
    alternates: canonicalFor(`/blog/${post.slug}`),
    robots: live ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      siteName: "HIG",
      url: canonicalUrl(`/blog/${post.slug}`),
      title,
      description,
      images,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      section: post.category || undefined,
      tags: post.tags,
    },
    twitter: { card: post.coverImage ? "summary_large_image" : "summary", title, description, images },
  };
}

/** Google's Article structured data (type BlogPosting). */
function jsonLd(post: Post) {
  const url = canonicalUrl(`/blog/${post.slug}`);
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: post.coverImage ? [canonicalUrl(post.coverImage)] : undefined,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.publishedAt && post.publishedAt > post.updatedAt ? post.publishedAt : post.updatedAt,
    articleSection: post.category || undefined,
    keywords: post.tags.length ? post.tags.join(", ") : undefined,
    author: { "@type": "Person", name: "Hig", url: canonicalUrl("/about") },
    publisher: { "@type": "Organization", name: "HIG", url: canonicalUrl("/") },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const found = await getReadablePost(slug);
  if (!found) notFound();
  const { post, live, related } = found;

  return (
    <PageShell active="Blog">
      {live && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(post) }} />}

      <article>
        <header id="top" className={`relative overflow-hidden bg-navy pb-[clamp(32px,4vw,52px)] pt-[clamp(104px,14vw,176px)] ${wrap}`}>
          <WaveArt />
          <div className="relative mx-auto max-w-[820px]">
            {!live && (
              <p className="mb-6 rounded-[14px] border border-solid border-heading/50 bg-[rgba(237,182,107,0.12)] px-5 py-3 font-montserrat text-[15px] font-semibold text-cream">
                {post.status === "draft" ? "Draft preview" : "Scheduled post preview"}: only you can see this page.{" "}
                <Link href={`/admin/posts/${post.id}`} className="text-heading underline underline-offset-4">
                  Back to the editor
                </Link>
              </p>
            )}
            <p className="hero-in flex flex-wrap items-center gap-x-3 gap-y-1 font-montserrat text-[15px] font-semibold">
              <Link href="/blog" className="text-heading transition-colors hover:text-cream">
                Blog
              </Link>
              {post.category && (
                <>
                  <span aria-hidden="true" className="text-body/50">/</span>
                  <Link
                    href={`/blog?category=${encodeURIComponent(post.category)}`}
                    className="text-heading transition-colors hover:text-cream"
                  >
                    {post.category}
                  </Link>
                </>
              )}
            </p>
            <h1 data-delay="1" className="hero-in mt-4 font-playfair text-[clamp(34px,5.6vw,64px)] font-medium leading-[1.16] text-cream [overflow-wrap:anywhere]">
              {post.title}
            </h1>
            <p data-delay="2" className="hero-in mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-montserrat text-[16px] font-medium text-body/80">
              <span>
                By{" "}
                <Link href="/about" className="font-semibold text-heading transition-colors hover:text-cream">
                  Hig
                </Link>
              </span>
              {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
              <span>{post.readingMinutes} min read</span>
            </p>
          </div>
        </header>

        <div className={`relative bg-navy pb-[clamp(56px,8vw,110px)] ${wrap}`}>
          {post.coverImage && (
            <div className="relative mx-auto mb-[clamp(32px,5vw,60px)] aspect-[16/9] max-w-[1120px] overflow-hidden rounded-[clamp(16px,2vw,26px)] border border-solid border-heading/35">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                preload
                sizes="(min-width: 1240px) 1120px, 92vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Cleaned by sanitizePostHtml() before it was stored. */}
          <div className="post-body mx-auto max-w-[820px]" dangerouslySetInnerHTML={{ __html: post.content }} />

          {post.tags.length > 0 && (
            <ul aria-label="Tags" className="mx-auto mt-[clamp(32px,5vw,52px)] flex max-w-[820px] flex-wrap gap-[10px]">
              {post.tags.map((t) => (
                <li key={t} className="rounded-full border border-solid border-heading/40 bg-[rgba(0,17,27,0.5)] px-4 py-[6px] font-montserrat text-[14px] font-semibold text-heading">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="keep-reading" className={`relative bg-navy pb-[clamp(64px,8vw,120px)] ${wrap}`}>
          <div className="mx-auto max-w-[1300px]">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(219,170,95,0.5)] to-transparent" />
            <h2 id="keep-reading" data-reveal="up" className="mt-[clamp(36px,5vw,60px)] font-playfair text-[clamp(30px,4.4vw,48px)] font-semibold leading-[1.2] text-heading">
              Keep <span className="italic">Reading</span>
            </h2>
            <div className="mt-8 grid gap-[clamp(22px,2.6vw,36px)] sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <BlogCard key={p.id} post={p} delay={i + 1} sizes="(min-width: 1360px) 410px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
