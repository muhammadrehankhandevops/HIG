import type { SQLInputValue } from "node:sqlite";
import { db } from "./db";

export type PostStatus = "draft" | "published";

/** What lists and cards need: everything except the article body and SEO overrides. */
export type PostSummary = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  readingMinutes: number;
  status: PostStatus;
  /** ISO time; a published post with a future date is "scheduled" and stays hidden until then. */
  publishedAt: string | null;
  updatedAt: string;
};

export type Post = PostSummary & {
  content: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
};

export type PostInput = Omit<Post, "id" | "updatedAt">;

type Row = Record<string, string | number | null>;

const SUMMARY =
  "id, slug, title, excerpt, cover_image, cover_alt, category, reading_minutes, status, published_at, updated_at";
/** Live right now: published and not scheduled for later. Binds one ISO timestamp. */
const LIVE = "status = 'published' AND published_at <= ?";

const now = () => new Date().toISOString();

function toSummary(r: Row): PostSummary {
  return {
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    excerpt: String(r.excerpt),
    coverImage: String(r.cover_image),
    coverAlt: String(r.cover_alt),
    category: String(r.category),
    readingMinutes: Number(r.reading_minutes),
    status: r.status as PostStatus,
    publishedAt: r.published_at === null ? null : String(r.published_at),
    updatedAt: String(r.updated_at),
  };
}

function toPost(r: Row): Post {
  return {
    ...toSummary(r),
    content: String(r.content),
    tags: JSON.parse(String(r.tags)) as string[],
    metaTitle: String(r.meta_title),
    metaDescription: String(r.meta_description),
  };
}

function all(sql: string, ...args: SQLInputValue[]) {
  return db().prepare(sql).all(...args) as Row[];
}
function one(sql: string, ...args: SQLInputValue[]) {
  return db().prepare(sql).get(...args) as Row | undefined;
}

export function isLive(post: Pick<Post, "status" | "publishedAt">): boolean {
  return post.status === "published" && post.publishedAt !== null && post.publishedAt <= now();
}

/* ------------------------------ public site ------------------------------ */

export function listLivePosts({
  limit,
  offset = 0,
  category = "",
}: {
  limit: number;
  offset?: number;
  category?: string;
}): { posts: PostSummary[]; total: number } {
  const where = `${LIVE}${category ? " AND category = ?" : ""}`;
  const args = category ? [now(), category] : [now()];
  return {
    posts: all(
      `SELECT ${SUMMARY} FROM posts WHERE ${where} ORDER BY published_at DESC, id DESC LIMIT ? OFFSET ?`,
      ...args,
      limit,
      offset,
    ).map(toSummary),
    total: Number(one(`SELECT COUNT(*) AS n FROM posts WHERE ${where}`, ...args)?.n ?? 0),
  };
}

export function listLiveCategories(): string[] {
  return all(
    `SELECT DISTINCT category FROM posts WHERE ${LIVE} AND category <> '' ORDER BY category COLLATE NOCASE`,
    now(),
  ).map((r) => String(r.category));
}

/** Newest other posts, same category first. */
export function listRelatedPosts(post: Post, limit: number): PostSummary[] {
  return all(
    `SELECT ${SUMMARY} FROM posts WHERE ${LIVE} AND id <> ?
     ORDER BY (category <> '' AND category = ?) DESC, published_at DESC LIMIT ?`,
    now(),
    post.id,
    post.category,
    limit,
  ).map(toSummary);
}

export function isLiveSlug(slug: string): boolean {
  return one(`SELECT 1 AS found FROM posts WHERE slug = ? AND ${LIVE}`, slug, now()) !== undefined;
}

export function listSitemapPosts(): { slug: string; updatedAt: string }[] {
  return all(`SELECT slug, updated_at FROM posts WHERE ${LIVE} ORDER BY published_at DESC`, now()).map((r) => ({
    slug: String(r.slug),
    updatedAt: String(r.updated_at),
  }));
}

/* --------------------- any status: callers check access -------------------- */

export function getPostBySlug(slug: string): Post | null {
  const row = one("SELECT * FROM posts WHERE slug = ?", slug);
  return row ? toPost(row) : null;
}

export function getPostById(id: number): Post | null {
  const row = one("SELECT * FROM posts WHERE id = ?", id);
  return row ? toPost(row) : null;
}

export type AdminFilter = "all" | "published" | "scheduled" | "draft";

export function listAdminPosts({
  filter,
  query,
  limit,
  offset,
}: {
  filter: AdminFilter;
  query: string;
  limit: number;
  offset: number;
}): { posts: PostSummary[]; total: number } {
  const conditions: string[] = [];
  const args: SQLInputValue[] = [];
  if (filter === "draft") conditions.push("status = 'draft'");
  if (filter === "published" || filter === "scheduled") {
    conditions.push(`status = 'published' AND published_at ${filter === "published" ? "<=" : ">"} ?`);
    args.push(now());
  }
  if (query) {
    const like = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
    conditions.push("(title LIKE ? ESCAPE '\\' OR slug LIKE ? ESCAPE '\\' OR category LIKE ? ESCAPE '\\')");
    args.push(like, like, like);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  return {
    posts: all(
      `SELECT ${SUMMARY} FROM posts ${where} ORDER BY COALESCE(published_at, updated_at) DESC, id DESC LIMIT ? OFFSET ?`,
      ...args,
      limit,
      offset,
    ).map(toSummary),
    total: Number(one(`SELECT COUNT(*) AS n FROM posts ${where}`, ...args)?.n ?? 0),
  };
}

export function countPosts(): Record<AdminFilter, number> {
  const t = now();
  const r = one(
    `SELECT COUNT(*) AS total,
            COALESCE(SUM(status = 'draft'), 0) AS draft,
            COALESCE(SUM(status = 'published' AND published_at <= ?), 0) AS live,
            COALESCE(SUM(status = 'published' AND published_at > ?), 0) AS scheduled
     FROM posts`,
    t,
    t,
  );
  return {
    all: Number(r?.total),
    published: Number(r?.live),
    scheduled: Number(r?.scheduled),
    draft: Number(r?.draft),
  };
}

/** Every category in use, for the editor's suggestions. */
export function listCategories(): string[] {
  return all("SELECT DISTINCT category FROM posts WHERE category <> '' ORDER BY category COLLATE NOCASE").map((r) =>
    String(r.category),
  );
}

export function slugTaken(slug: string, exceptId: number | null): boolean {
  return one("SELECT 1 AS found FROM posts WHERE slug = ? AND id <> ?", slug, exceptId ?? 0) !== undefined;
}

/** Inserts (`id` null) or updates; returns the post id, or null when that post no longer exists. */
export function savePost(id: number | null, p: PostInput): number | null {
  const t = now();
  const values = [
    p.slug,
    p.title,
    p.excerpt,
    p.content,
    p.coverImage,
    p.coverAlt,
    p.category,
    JSON.stringify(p.tags),
    p.metaTitle,
    p.metaDescription,
    p.readingMinutes,
    p.status,
    p.publishedAt,
    t,
  ];
  if (id === null) {
    const res = db()
      .prepare(
        `INSERT INTO posts (slug, title, excerpt, content, cover_image, cover_alt, category, tags, meta_title,
           meta_description, reading_minutes, status, published_at, updated_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(...values, t);
    return Number(res.lastInsertRowid);
  }
  const res = db()
    .prepare(
      `UPDATE posts SET slug = ?, title = ?, excerpt = ?, content = ?, cover_image = ?, cover_alt = ?, category = ?,
         tags = ?, meta_title = ?, meta_description = ?, reading_minutes = ?, status = ?, published_at = ?, updated_at = ?
       WHERE id = ?`,
    )
    .run(...values, id);
  return Number(res.changes) > 0 ? id : null;
}

export function deletePost(id: number): void {
  db().prepare("DELETE FROM posts WHERE id = ?").run(id);
}
