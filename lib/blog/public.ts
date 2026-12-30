import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { getSession } from "../admin/auth";
import { getPostBySlug, isLive, listLiveCategories, listLivePosts, listRelatedPosts } from "./posts";

/* Reads for the public pages. Each one waits for a real request (`connection()`): the Docker image
   is built without the database, so anything prerendered there would show an empty blog after
   every deploy. The database is on another server, so a page that can do without posts must say
   what it shows when they cannot be read. `connection()` stays outside try/catch: Next.js uses
   its rejection to stop prerendering. */

export const POSTS_PER_PAGE = 9;

/** For the home page, which must never fail because of the blog: no posts when they cannot be read. */
export const getLatestPosts = cache(async (limit: number) => {
  await connection();
  try {
    return (await listLivePosts({ limit })).posts;
  } catch (err) {
    console.error("Blog posts could not be read for the home page:", err);
    return [];
  }
});

/** One page of the blog list, or null when the posts cannot be read. */
export async function getBlogPage(page: number, category: string) {
  await connection();
  try {
    const [{ posts, total }, categories] = await Promise.all([
      listLivePosts({ limit: POSTS_PER_PAGE, offset: (page - 1) * POSTS_PER_PAGE, category }),
      listLiveCategories(),
    ]);
    return { posts, pages: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)), categories };
  } catch (err) {
    console.error("Blog posts could not be read for /blog:", err);
    return null;
  }
}

/** A post visitors may read, or any post (as a preview) for the signed-in admin. */
export const getReadablePost = cache(async (slug: string) => {
  await connection();
  const post = await getPostBySlug(slug);
  if (!post) return null;
  const live = isLive(post);
  if (!live && !(await getSession())) return null;
  return { post, live, related: await listRelatedPosts(post, 3) };
});
