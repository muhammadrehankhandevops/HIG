"use server";

import { refresh } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSession, requireAdmin } from "@/lib/admin/auth";
import { SESSION_COOKIE, SESSION_SECONDS, checkCredentials, createToken, isAdminConfigured } from "@/lib/admin/session";
import { UPLOAD_URL, autoExcerpt, hasContent, readingMinutes, sanitizePostHtml } from "@/lib/blog/content";
import { SlugTakenError, deletePost, getPostById, savePost, slugTaken, type PostStatus } from "@/lib/blog/posts";
import { SLUG_MAX, slugify } from "@/lib/blog/slug";

/* ------------------------------ login ------------------------------ */

const FAILURE_WINDOW = 15 * 60 * 1000;
const MAX_FAILURES = 8;
/* Failed logins per IP (in memory, like the contact form's throttle). */
const failures = new Map<string, number[]>();

async function clientIp() {
  // The last entry is the one our own nginx added; earlier ones can be made up by the client.
  return (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

export type LoginState = { error: string; email: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);
  const fail = (error: string) => ({ error, email });

  if (!isAdminConfigured()) return fail("Admin login is not set up yet: ADMIN_EMAIL and ADMIN_PASSWORD_HASH are missing.");

  const ip = await clientIp();
  const recent = (failures.get(ip) ?? []).filter((t) => Date.now() - t < FAILURE_WINDOW);
  if (recent.length >= MAX_FAILURES) return fail("Too many failed attempts. Please try again in 15 minutes.");

  if (!checkCredentials(email, password)) {
    failures.set(ip, [...recent, Date.now()]);
    return fail("The email or password is not correct.");
  }

  failures.delete(ip);
  (await cookies()).set(SESSION_COOKIE, createToken()!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ------------------------------ posts ------------------------------ */

export type PostPayload = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  /** Comma-separated. */
  tags: string;
  metaTitle: string;
  metaDescription: string;
  status: PostStatus;
  /** ISO time, or "" for "when it is first published". */
  publishedAt: string;
};

export type PostField = keyof PostPayload;
export type SaveResult =
  | { ok: true; id: string; slug: string; excerpt: string; status: PostStatus; publishedAt: string | null }
  | { ok: false; error: string; field?: PostField };

const LIMITS = { title: 200, excerpt: 300, coverAlt: 200, category: 60, tags: 400, metaTitle: 120, metaDescription: 320 };

export async function saveBlogPost(payload: PostPayload): Promise<SaveResult> {
  const fail = (error: string, field?: PostField): SaveResult => ({ ok: false, error, field });
  // Not requireAdmin(): its redirect would throw away what the author has just written.
  if (!(await getSession())) {
    return fail("Your session has expired. Sign in again in a new tab, then save here: your text is still on this page.");
  }

  // Server actions are public endpoints: the TypeScript type says nothing about what was really sent.
  const raw = (payload ?? {}) as Record<string, unknown>;
  const line = (key: PostField) => (typeof raw[key] === "string" ? raw[key].replace(/\s+/g, " ").trim() : "");

  const id = typeof raw.id === "string" ? raw.id : null;
  const status: PostStatus = raw.status === "published" ? "published" : "draft";

  const title = line("title");
  if (!title) return fail("Please add a title.", "title");
  for (const [key, max] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
    if (line(key).length > max) return fail(`This is too long: use at most ${max} characters.`, key);
  }

  const content = sanitizePostHtml(typeof raw.content === "string" ? raw.content : "");
  if (status === "published" && !hasContent(content)) return fail("Write the post before publishing it.", "content");

  const coverImage = line("coverImage");
  if (coverImage && !UPLOAD_URL.test(coverImage)) return fail("Please upload the cover image again.", "coverImage");

  const date = line("publishedAt") ? new Date(line("publishedAt")) : null;
  if (date && Number.isNaN(date.getTime())) return fail("This date is not valid.", "publishedAt");
  const publishedAt = date?.toISOString() ?? (status === "published" ? new Date().toISOString() : null);

  const tags = [...new Set(line("tags").split(",").map((t) => t.trim()).filter(Boolean))];
  const excerpt = line("excerpt") || autoExcerpt(content);

  try {
    // A typed slug must be free; one made from the title gets a number until it is.
    const typed = slugify(line("slug"));
    let slug = typed || slugify(title) || "post";
    if (typed && (await slugTaken(typed, id))) throw new SlugTakenError();
    for (let n = 2, base = slug; await slugTaken(slug, id); n++) slug = `${base.slice(0, SLUG_MAX - 5)}-${n}`;

    const savedId = await savePost(id, {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      coverAlt: line("coverAlt"),
      category: line("category"),
      tags,
      metaTitle: line("metaTitle"),
      metaDescription: line("metaDescription"),
      readingMinutes: readingMinutes(content),
      status,
      publishedAt,
    });
    if (savedId === null) return fail("This post was deleted in the meantime.");
    return { ok: true, id: savedId, slug, excerpt, status, publishedAt };
  } catch (err) {
    if (err instanceof SlugTakenError) return fail("Another post already uses this URL.", "slug");
    console.error("Blog post could not be saved:", err);
    return fail("Not saved: the database could not be reached. Your text is still here, please try again.");
  }
}

export async function setBlogPostStatus(id: string, status: PostStatus): Promise<{ error: string }> {
  await requireAdmin();
  const post = await getPostById(id);
  if (!post) return { error: "This post no longer exists." };
  if (status === "published" && !hasContent(post.content)) return { error: "This post is still empty." };
  await savePost(id, {
    ...post,
    status: status === "published" ? "published" : "draft",
    publishedAt: post.publishedAt ?? (status === "published" ? new Date().toISOString() : null),
  });
  refresh();
  return { error: "" };
}

export async function deleteBlogPost(id: string): Promise<void> {
  await requireAdmin();
  await deletePost(id);
  refresh();
}
