import { MongoClient, type Collection } from "mongodb";

/* Blog posts live in MongoDB: MONGODB_URI, and MONGODB_DB for the database name (default hig_blog).
   The driver keeps a connection pool and reconnects by itself after an outage. */

export type PostDoc = {
  slug: string;
  title: string;
  excerpt: string;
  /** Cleaned by sanitizePostHtml(). */
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  readingMinutes: number;
  status: "draft" | "published";
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

async function connect(): Promise<Collection<PostDoc>> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  // Short timeouts: a visitor should not wait half a minute (the driver's default) for a database that is down.
  const client = new MongoClient(uri, {
    appName: "hig-blog",
    maxPoolSize: 10,
    connectTimeoutMS: 5000,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 15_000,
  });
  try {
    const posts = client.db(process.env.MONGODB_DB || "hig_blog").collection<PostDoc>("posts");
    // Does nothing when they already exist.
    await posts.createIndexes([
      { key: { slug: 1 }, unique: true },
      { key: { status: 1, publishedAt: -1 } },
    ]);
    return posts;
  } catch (err) {
    await client.close().catch(() => {});
    throw err;
  }
}

/* Kept on globalThis so dev hot reloads reuse the connection. Opened on first use, never at import
   time: `next build` loads these modules without a database. */
const store = globalThis as unknown as { higBlogPosts?: Promise<Collection<PostDoc>> };

export function postsCollection(): Promise<Collection<PostDoc>> {
  return (store.higBlogPosts ??= connect().catch((err) => {
    store.higBlogPosts = undefined; // so that the next request tries again
    throw err;
  }));
}
