import { MongoServerError, ObjectId, type Filter, type WithId } from "mongodb";
import { postsCollection, type PostDoc } from "./db";

export type PostStatus = PostDoc["status"];

/** What lists and cards need: everything except the article body and SEO overrides. */
export type PostSummary = {
  id: string;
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

const NOT_IN_SUMMARY = { content: 0, tags: 0, metaTitle: 0, metaDescription: 0, createdAt: 0 } as const;
type SummaryDoc = Omit<WithId<PostDoc>, keyof typeof NOT_IN_SUMMARY>;

/** Live right now: published and not scheduled for later. */
const live = () => ({ status: "published" as const, publishedAt: { $lte: new Date() } });

function toSummary(d: SummaryDoc): PostSummary {
  return {
    id: d._id.toHexString(),
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    coverImage: d.coverImage,
    coverAlt: d.coverAlt,
    category: d.category,
    readingMinutes: d.readingMinutes,
    status: d.status,
    publishedAt: d.publishedAt?.toISOString() ?? null,
    updatedAt: d.updatedAt.toISOString(),
  };
}

function toPost(d: WithId<PostDoc>): Post {
  return {
    ...toSummary(d),
    content: d.content,
    tags: d.tags,
    metaTitle: d.metaTitle,
    metaDescription: d.metaDescription,
  };
}

/** Ids come from URLs and form posts, so anything that is not one means "no such post". */
const objectId = (id: unknown) => (typeof id === "string" && /^[a-f0-9]{24}$/.test(id) ? new ObjectId(id) : null);

const byName = (names: string[]) => names.sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));

export function isLive(post: Pick<Post, "status" | "publishedAt">): boolean {
  return post.status === "published" && post.publishedAt !== null && post.publishedAt <= new Date().toISOString();
}

/* ------------------------------ public site ------------------------------ */

export async function listLivePosts({
  limit,
  offset = 0,
  category = "",
}: {
  limit: number;
  offset?: number;
  category?: string;
}): Promise<{ posts: PostSummary[]; total: number }> {
  const posts = await postsCollection();
  const where: Filter<PostDoc> = category ? { ...live(), category } : live();
  const [docs, total] = await Promise.all([
    posts
      .find(where)
      .project<SummaryDoc>(NOT_IN_SUMMARY)
      .sort({ publishedAt: -1, _id: -1 })
      .skip(offset)
      .limit(limit)
      .toArray(),
    posts.countDocuments(where),
  ]);
  return { posts: docs.map(toSummary), total };
}

export async function listLiveCategories(): Promise<string[]> {
  return byName(await (await postsCollection()).distinct("category", { ...live(), category: { $ne: "" } }));
}

/** Newest other posts, same category first. */
export async function listRelatedPosts(post: Post, limit: number): Promise<PostSummary[]> {
  const docs = await (await postsCollection())
    .aggregate<SummaryDoc>([
      { $match: { ...live(), _id: { $ne: objectId(post.id) } } },
      { $project: NOT_IN_SUMMARY },
      { $set: { related: { $and: [{ $ne: ["$category", ""] }, { $eq: ["$category", { $literal: post.category }] }] } } },
      { $sort: { related: -1, publishedAt: -1, _id: -1 } },
      { $limit: limit },
    ])
    .toArray();
  return docs.map(toSummary);
}

export async function isLiveSlug(slug: string): Promise<boolean> {
  return (await (await postsCollection()).findOne({ slug, ...live() }, { projection: { _id: 1 } })) !== null;
}

export async function listSitemapPosts(): Promise<{ slug: string; updatedAt: string }[]> {
  const docs = await (await postsCollection())
    .find(live())
    .project<Pick<PostDoc, "slug" | "updatedAt">>({ slug: 1, updatedAt: 1 })
    .sort({ publishedAt: -1, _id: -1 })
    .toArray();
  return docs.map((d) => ({ slug: d.slug, updatedAt: d.updatedAt.toISOString() }));
}

/* --------------------- any status: callers check access -------------------- */

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const doc = await (await postsCollection()).findOne({ slug });
  return doc && toPost(doc);
}

export async function getPostById(id: string): Promise<Post | null> {
  const _id = objectId(id);
  const doc = _id && (await (await postsCollection()).findOne({ _id }));
  return doc && toPost(doc);
}

export type AdminFilter = "all" | "published" | "scheduled" | "draft";

const adminFilter = (filter: AdminFilter): Filter<PostDoc> =>
  filter === "published"
    ? live()
    : filter === "scheduled"
      ? { status: "published", publishedAt: { $gt: new Date() } }
      : filter === "draft"
        ? { status: "draft" }
        : {};

export async function listAdminPosts({
  filter,
  query,
  limit,
  offset,
}: {
  filter: AdminFilter;
  query: string;
  limit: number;
  offset: number;
}): Promise<{ posts: PostSummary[]; total: number }> {
  const posts = await postsCollection();
  const where = adminFilter(filter);
  if (query) {
    const text = { $regex: query.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"), $options: "i" };
    where.$or = [{ title: text }, { slug: text }, { category: text }];
  }
  const [docs, total] = await Promise.all([
    posts
      .aggregate<SummaryDoc>([
        { $match: where },
        { $project: NOT_IN_SUMMARY },
        { $set: { sortedBy: { $ifNull: ["$publishedAt", "$updatedAt"] } } },
        { $sort: { sortedBy: -1, _id: -1 } },
        { $skip: offset },
        { $limit: limit },
      ])
      .toArray(),
    posts.countDocuments(where),
  ]);
  return { posts: docs.map(toSummary), total };
}

export async function countPosts(): Promise<Record<AdminFilter, number>> {
  const posts = await postsCollection();
  const [all, published, scheduled, draft] = await Promise.all(
    (["all", "published", "scheduled", "draft"] as const).map((f) => posts.countDocuments(adminFilter(f))),
  );
  return { all, published, scheduled, draft };
}

/** Every category in use, for the editor's suggestions. */
export async function listCategories(): Promise<string[]> {
  return byName(await (await postsCollection()).distinct("category", { category: { $ne: "" } }));
}

export async function slugTaken(slug: string, exceptId: string | null): Promise<boolean> {
  const _id = objectId(exceptId);
  const where: Filter<PostDoc> = _id ? { slug, _id: { $ne: _id } } : { slug };
  return (await (await postsCollection()).findOne(where, { projection: { _id: 1 } })) !== null;
}

/** Another post got this slug between slugTaken() and savePost(). */
export class SlugTakenError extends Error {}

/** Inserts (`id` null) or updates; returns the post id, or null when that post no longer exists. */
export async function savePost(id: string | null, p: PostInput): Promise<string | null> {
  const updatedAt = new Date();
  // Field by field: `p` may be a whole Post, with fields that do not belong in the document.
  const values = {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    coverImage: p.coverImage,
    coverAlt: p.coverAlt,
    category: p.category,
    tags: p.tags,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    readingMinutes: p.readingMinutes,
    status: p.status,
    publishedAt: p.publishedAt === null ? null : new Date(p.publishedAt),
    updatedAt,
  };
  const posts = await postsCollection();
  try {
    if (id === null) return (await posts.insertOne({ ...values, createdAt: updatedAt })).insertedId.toHexString();
    const _id = objectId(id);
    return _id && (await posts.updateOne({ _id }, { $set: values })).matchedCount > 0 ? id : null;
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) throw new SlugTakenError();
    throw err;
  }
}

export async function deletePost(id: string): Promise<void> {
  const _id = objectId(id);
  if (_id) await (await postsCollection()).deleteOne({ _id });
}
