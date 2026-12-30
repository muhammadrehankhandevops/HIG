import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BlogCard from "@/components/blog/BlogCard";
import Pagination from "@/components/blog/Pagination";
import PageShell from "@/components/PageShell";
import WaveArt from "@/components/WaveArt";
import { getBlogPage } from "@/lib/blog/public";
import { canonicalFor } from "@/lib/seo";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

type Search = PageProps<"/blog">["searchParams"];

async function readSearch(searchParams: Search) {
  const { page, category } = await searchParams;
  return {
    page: typeof page === "string" && /^[1-9]\d{0,4}$/.test(page) ? Number(page) : 1,
    category: typeof category === "string" ? category.slice(0, 60) : "",
  };
}

function blogHref(page: number, category: string) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (page > 1) q.set("page", String(page));
  return q.size ? `/blog?${q}` : "/blog";
}

export async function generateMetadata({ searchParams }: PageProps<"/blog">): Promise<Metadata> {
  const { page, category } = await readSearch(searchParams);
  return {
    title: page > 1 ? `Blog, page ${page} — HIG` : "Blog — HIG",
    description:
      "Articles and reflections by Hig on science, nature and the human experience, and the unseen connections between them.",
    // Category views repeat posts of the main list, so they point to it.
    alternates: canonicalFor(category ? "/blog" : blogHref(page, "")),
  };
}

const chip =
  "rounded-full border border-solid px-4 py-[7px] font-montserrat text-[14px] font-semibold transition-colors hover:border-heading hover:text-cream";

async function PostList({ searchParams }: { searchParams: Search }) {
  const { page, category } = await readSearch(searchParams);
  const list = await getBlogPage(page, category);
  if (!list) {
    return (
      <div className="py-[clamp(24px,6vw,72px)] text-center">
        <p className="font-playfair text-[clamp(24px,4vw,34px)] font-medium text-heading">The blog is not available right now</p>
        <p className="mt-3 font-montserrat text-[17px] font-medium leading-[1.7] text-body">Please try again in a few minutes.</p>
      </div>
    );
  }
  const { posts, pages, categories } = list;

  return (
    <>
      {categories.length > 1 && (
        <nav aria-label="Categories" className="mb-[clamp(28px,4vw,44px)] flex flex-wrap gap-3">
          {["", ...categories].map((c) => (
            <Link
              key={c}
              href={blogHref(1, c)}
              scroll={false}
              aria-current={c === category ? "true" : undefined}
              className={`${chip} ${
                c === category ? "border-heading bg-[rgba(237,182,107,0.16)] text-cream" : "border-heading/40 text-heading"
              }`}
            >
              {c || "All"}
            </Link>
          ))}
        </nav>
      )}

      {posts.length > 0 ? (
        <div className="grid gap-[clamp(22px,2.6vw,36px)] sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard
              key={post.id}
              post={post}
              delay={(i % 3) + 1}
              sizes="(min-width: 1360px) 410px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            />
          ))}
        </div>
      ) : (
        <div className="py-[clamp(24px,6vw,72px)] text-center">
          <p className="font-playfair text-[clamp(24px,4vw,34px)] font-medium text-heading">
            {page > 1 || category ? "Nothing to read here" : "The first article is on its way"}
          </p>
          <p className="mt-3 font-montserrat text-[17px] font-medium leading-[1.7] text-body">
            {page > 1 || category ? (
              <Link href="/blog" className="text-heading underline underline-offset-4 hover:text-cream">
                See all blog posts
              </Link>
            ) : (
              "Please come back soon."
            )}
          </p>
        </div>
      )}

      <Pagination page={page} pages={pages} href={(p) => blogHref(p, category)} />
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/blog">) {
  return (
    <PageShell active="Blog">
      <section id="top" className={`relative overflow-hidden bg-navy pb-[clamp(36px,5vw,64px)] pt-[clamp(112px,16vw,184px)] ${wrap}`}>
        <WaveArt />
        <div className="relative mx-auto max-w-[1300px]">
          <p className="hero-in w-fit font-montserrat text-[clamp(15px,3.6vw,22px)] font-semibold uppercase tracking-[0.04em] gold-text">
            The Blog
          </p>
          <h1 data-delay="1" className="hero-in mt-3 font-playfair text-[clamp(40px,8vw,84px)] font-normal leading-[1.1] text-cream">
            Notes on the <span className="italic text-heading">Unseen.</span>
          </h1>
          <p data-delay="2" className="hero-in mt-5 max-w-[640px] font-montserrat text-[clamp(16px,1.6vw,19px)] font-medium leading-[1.8] text-body">
            Articles and reflections by Hig on science, nature and the human experience.
          </p>
        </div>
      </section>

      <section className={`relative min-h-[420px] bg-navy pb-[clamp(64px,8vw,120px)] ${wrap}`}>
        <div className="mx-auto max-w-[1300px]">
          <Suspense fallback={null}>
            <PostList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
