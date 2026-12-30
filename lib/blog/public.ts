import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { getSession } from "../admin/auth";
import { getPostBySlug, isLive, listLiveCategories, listLivePosts, listRelatedPosts } from "./posts";

/* Reads for the public pages. Each one waits for a real request (`connection()`): the Docker image
   is built without the database, so anything prerendered there would show an empty blog after
   every deploy. SQLite answers in well under a millisecond, so nothing needs caching. */

export const POSTS_PER_PAGE = 9;

export const getLatestPosts = cache(async (limit: number) => {
  await connection();
  return listLivePosts({ limit }).posts;
});

export async function getBlogPage(page: number, category: string) {
  await connection();
  const { posts, total } = listLivePosts({
    limit: POSTS_PER_PAGE,
    offset: (page - 1) * POSTS_PER_PAGE,
    category,
  });
  return { posts, pages: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)), categories: listLiveCategories() };
}

/** A post visitors may read, or any post (as a preview) for the signed-in admin. */
export const getReadablePost = cache(async (slug: string) => {
  await connection();
  const post = getPostBySlug(slug);
  if (!post) return null;
  const live = isLive(post);
  if (!live && !(await getSession())) return null;
  return { post, live, related: listRelatedPosts(post, 3) };
});
