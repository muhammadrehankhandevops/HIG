import Image from "next/image";
import Link from "next/link";
import { formatShortDate } from "@/lib/blog/format";
import type { PostSummary } from "@/lib/blog/posts";

/** One post in a grid (home page, /blog, "Keep reading"). The whole card is clickable. */
export default function BlogCard({ post, delay, sizes }: { post: PostSummary; delay?: number; sizes: string }) {
  return (
    <article
      data-reveal="up"
      data-delay={delay}
      className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-solid border-heading/30 bg-[linear-gradient(160deg,rgba(14,52,66,0.7),rgba(1,19,29,0.88))] shadow-[0_20px_36px_-26px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow,translate] duration-500 focus-within:border-heading/80 hover:-translate-y-[6px] hover:border-heading/80 hover:shadow-[0_26px_44px_-22px_rgba(237,182,107,0.35)]"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[radial-gradient(80%_90%_at_50%_40%,rgba(24,72,112,0.55),rgba(0,17,27,0.9))]">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.05]"
          />
        ) : (
          <span className="absolute left-1/2 top-1/2 h-[52px] w-[128px] -translate-x-1/2 -translate-y-1/2 opacity-70">
            <Image src="/icons/infinity-logo.svg" alt="" fill unoptimized />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-[clamp(20px,5vw,28px)]">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-montserrat text-[14px] font-semibold leading-6 text-body/75">
          {post.category && <span className="uppercase tracking-[0.08em] gold-text">{post.category}</span>}
          {post.publishedAt && <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time>}
        </p>
        <h3 className="mt-2 line-clamp-2 font-playfair text-[clamp(23px,6vw,28px)] font-semibold leading-[1.28] text-heading [overflow-wrap:anywhere]">
          <Link href={`/blog/${post.slug}`} className="outline-none after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="mt-3 line-clamp-3 font-montserrat text-[16px] font-medium leading-[1.7] text-body [overflow-wrap:anywhere]">
            {post.excerpt}
          </p>
        )}
        <p className="mt-auto flex items-center justify-between gap-4 pt-6 font-montserrat text-[14px] font-semibold text-body/75">
          <span aria-hidden="true" className="flex items-center gap-2 text-heading">
            Read article
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[17px] transition-transform duration-300 group-hover:translate-x-[5px]">
              <path d="M3.5 10h13M11.5 5l5 5-5 5" />
            </svg>
          </span>
          <span>{post.readingMinutes} min read</span>
        </p>
      </div>
    </article>
  );
}
