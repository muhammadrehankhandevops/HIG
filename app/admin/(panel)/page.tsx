import Image from "next/image";
import Link from "next/link";
import PostActions from "@/components/admin/PostActions";
import { button, field } from "@/components/admin/styles";
import Pagination from "@/components/blog/Pagination";
import { requireAdmin } from "@/lib/admin/auth";
import { formatShortDate } from "@/lib/blog/format";
import { countPosts, isLive, listAdminPosts, type AdminFilter, type PostSummary } from "@/lib/blog/posts";

export const instant = false;

const PER_PAGE = 20;
const FILTERS: { key: AdminFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "scheduled", label: "Scheduled" },
  { key: "draft", label: "Drafts" },
];

function StatusBadge({ post }: { post: PostSummary }) {
  const [label, look] = isLive(post)
    ? ["Published", "border-[#7fd6a4]/50 bg-[#7fd6a4]/10 text-[#a5e8c0]"]
    : post.status === "published"
      ? ["Scheduled", "border-[#9fd0f5]/50 bg-[#9fd0f5]/10 text-[#b9def8]"]
      : ["Draft", "border-body/35 bg-body/10 text-body/85"];
  return <span className={`inline-block rounded-full border border-solid px-3 py-[2px] text-[13px] font-semibold ${look}`}>{label}</span>;
}

export default async function Page({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const search = await searchParams;
  const filter = FILTERS.find((f) => f.key === search.status)?.key ?? "all";
  const query = typeof search.q === "string" ? search.q.trim().slice(0, 100) : "";
  const page = typeof search.page === "string" && /^[1-9]\d{0,4}$/.test(search.page) ? Number(search.page) : 1;

  const [counts, { posts, total }] = await Promise.all([
    countPosts(),
    listAdminPosts({ filter, query, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }),
  ]);

  const href = (next: { status?: AdminFilter; page?: number }) => {
    const q = new URLSearchParams();
    const status = next.status ?? filter;
    if (status !== "all") q.set("status", status);
    if (query) q.set("q", query);
    if (next.page && next.page > 1) q.set("page", String(next.page));
    return q.size ? `/admin?${q}` : "/admin";
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-playfair text-[clamp(30px,4vw,42px)] font-medium leading-[1.2] text-heading">Blog posts</h1>
        <Link href="/admin/posts/new" className={button.gold}>
          Add new post
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Link
              key={f.key}
              href={href({ status: f.key })}
              aria-current={f.key === filter ? "true" : undefined}
              className={`rounded-full border border-solid px-4 py-[6px] text-[14px] font-semibold transition-colors hover:border-heading hover:text-cream ${
                f.key === filter ? "border-heading bg-heading/15 text-cream" : "border-heading/35 text-heading"
              }`}
            >
              {f.label} ({counts[f.key]})
            </Link>
          ))}
        </nav>
        <form action="/admin" className="flex w-full gap-2 sm:w-auto">
          {filter !== "all" && <input type="hidden" name="status" value={filter} />}
          <input key={query} type="search" name="q" defaultValue={query} aria-label="Search posts" placeholder="Search posts" className={`${field} h-[44px] sm:w-[260px]`} />
          <button type="submit" className={button.outline}>
            Search
          </button>
        </form>
      </div>

      {posts.length === 0 ? (
        <div className="mt-8 rounded-[18px] border border-dashed border-heading/35 px-6 py-16 text-center">
          <p className="font-playfair text-[26px] text-heading">{counts.all === 0 ? "No posts yet" : "No posts found"}</p>
          <p className="mt-2 text-body/80">
            {counts.all === 0 ? "Write the first one with “Add new post”." : "Try another search or filter."}
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-heading/15 overflow-hidden rounded-[18px] border border-solid border-heading/30 bg-[rgba(4,26,38,0.75)]">
          {posts.map((post) => (
            <li key={post.id} className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:gap-6 md:px-5">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="relative block h-[60px] w-[92px] shrink-0 overflow-hidden rounded-[10px] bg-[rgba(24,72,112,0.35)]">
                  {post.coverImage && <Image src={post.coverImage} alt="" fill sizes="92px" className="object-cover" />}
                </span>
                <div className="min-w-0">
                  <Link href={`/admin/posts/${post.id}`} className="line-clamp-2 text-[17px] font-semibold leading-snug text-cream transition-colors hover:text-heading">
                    {post.title}
                  </Link>
                  <p className="mt-1 truncate text-[13.5px] text-body/65">/blog/{post.slug}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:w-[330px] md:shrink-0">
                <StatusBadge post={post} />
                <span className="text-[14px] text-body/80">
                  {post.publishedAt ? formatShortDate(post.publishedAt) : `Edited ${formatShortDate(post.updatedAt)}`}
                </span>
                {post.category && <span className="text-[14px] text-heading">{post.category}</span>}
              </div>
              <PostActions id={post.id} slug={post.slug} title={post.title} status={post.status} live={isLive(post)} />
            </li>
          ))}
        </ul>
      )}

      <Pagination page={page} pages={Math.ceil(total / PER_PAGE)} href={(p) => href({ page: p })} />
    </>
  );
}
