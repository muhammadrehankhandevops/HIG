"use client";

import type { Editor } from "ckeditor5";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { saveBlogPost, type PostField, type PostPayload } from "@/app/admin/actions";
import type { Post, PostStatus } from "@/lib/blog/posts";
import { slugify } from "@/lib/blog/slug";
import CoverField from "./CoverField";
import RichEditor from "./RichEditor";
import { button, field, hint, label } from "./styles";

/** ISO time → the value a datetime-local input needs, in the author's time zone. */
function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

type Form = Omit<PostPayload, "id" | "status">;

const box = "rounded-[18px] border border-solid border-heading/30 bg-[rgba(4,26,38,0.75)] p-5";
const boxTitle = "font-playfair text-[21px] font-semibold text-heading";

export default function PostForm({ post, categories, licenseKey }: { post: Post | null; categories: string[]; licenseKey: string }) {
  const [form, setForm] = useState<Form>(() => ({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverImage: post?.coverImage ?? "",
    coverAlt: post?.coverAlt ?? "",
    category: post?.category ?? "",
    tags: post?.tags.join(", ") ?? "",
    metaTitle: post?.metaTitle ?? "",
    metaDescription: post?.metaDescription ?? "",
    publishedAt: toLocalInput(post?.publishedAt ?? null),
  }));
  /** What the server has: null until the first save. */
  const [saved, setSaved] = useState(post && { id: post.id, slug: post.slug, status: post.status });
  const [slugTouched, setSlugTouched] = useState(post !== null);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string; field?: PostField } | null>(null);
  const [pending, start] = useTransition();
  const editor = useRef<Editor | null>(null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function update(change: Partial<Form>) {
    setForm((f) => {
      const next = { ...f, ...change };
      if (change.title !== undefined && !slugTouched) next.slug = slugify(change.title);
      return next;
    });
    setDirty(true);
    setNotice(null);
  }

  const [scheduled, setScheduled] = useState(false);
  useEffect(() => {
    const check = () => setScheduled(form.publishedAt !== "" && new Date(form.publishedAt).getTime() > Date.now());
    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, [form.publishedAt]);

  function save(status: PostStatus) {
    if (editor.current?.plugins.get("PendingActions").hasAny) {
      setNotice({ ok: false, text: "An image is still uploading. Please wait a moment and save again." });
      return;
    }
    start(async () => {
      const sent = form;
      const result = await saveBlogPost({
        ...sent,
        id: saved?.id ?? null,
        status,
        publishedAt: sent.publishedAt ? new Date(sent.publishedAt).toISOString() : "",
      }).catch(() => ({ ok: false as const, error: "Could not reach the server. Your text is still here: please try again.", field: undefined }));

      if (!result.ok) {
        setNotice({ ok: false, text: result.error, field: result.field });
        document.getElementById(`post-${result.field}`)?.focus();
        return;
      }
      setSaved({ id: result.id, slug: result.slug, status: result.status });
      setSlugTouched(true);
      // Fill in what the server decided, without touching anything typed while it was saving.
      setForm((f) => ({
        ...f,
        slug: f.slug === sent.slug ? result.slug : f.slug,
        excerpt: f.excerpt === sent.excerpt ? result.excerpt : f.excerpt,
        publishedAt: f.publishedAt === sent.publishedAt ? toLocalInput(result.publishedAt) : f.publishedAt,
      }));
      setDirty(latest.current !== sent);
      const future = result.publishedAt !== null && new Date(result.publishedAt).getTime() > Date.now();
      setNotice({
        ok: true,
        text: status === "draft" ? "Draft saved." : future ? "Scheduled. It will appear on the blog by itself." : "Published. It is live on the blog.",
      });
      window.history.replaceState(null, "", `/admin/posts/${result.id}`);
    });
  }

  /** Newest form state, to notice edits made while a save was running. */
  const latest = useRef(form);
  useEffect(() => {
    latest.current = form;
  }, [form]);

  const isPublished = saved?.status === "published";
  const text = (key: Exclude<PostField, "id" | "status">) => ({
    id: `post-${key}`,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update({ [key]: e.target.value }),
    "aria-invalid": notice?.field === key || undefined,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(saved?.status ?? "draft");
      }}
    >
      <Link href="/admin" className="font-semibold text-heading transition-colors hover:text-cream">
        ← All posts
      </Link>
      <h1 className="mt-2 font-playfair text-[clamp(30px,4vw,42px)] font-medium leading-[1.2] text-heading">
        {saved ? "Edit post" : "Add new post"}
      </h1>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <label htmlFor="post-title" className={label}>
              Title
            </label>
            <input {...text("title")} type="text" maxLength={200} autoFocus={!post} placeholder="What is this post about?" className={`${field} h-[60px] font-playfair !text-[24px] !font-semibold`} />
          </div>

          <div>
            <label htmlFor="post-slug" className={label}>
              URL
            </label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-body/65">/blog/</span>
              <input
                {...text("slug")}
                onChange={(e) => {
                  setSlugTouched(e.target.value !== "");
                  update({ slug: e.target.value });
                }}
                onBlur={() => slugify(form.slug) !== form.slug && update({ slug: slugify(form.slug) })}
                type="text"
                spellCheck={false}
                placeholder="made-from-the-title"
                className={`${field} h-[44px]`}
              />
            </div>
            {isPublished && <p className={hint}>This post is public: changing its URL breaks links people have already shared.</p>}
          </div>

          <div>
            <p className={label}>Content</p>
            <RichEditor
              initialData={post?.content ?? ""}
              licenseKey={licenseKey}
              onReady={(e) => {
                editor.current = e;
              }}
              onChange={(content) => update({ content })}
              onError={(message) => setNotice({ ok: false, text: message })}
            />
          </div>

          <div className={box}>
            <label htmlFor="post-excerpt" className={label}>
              Excerpt
            </label>
            <textarea {...text("excerpt")} rows={3} maxLength={300} placeholder="One or two sentences for the blog cards." className={`${field} resize-y py-3`} />
            <p className={hint}>Leave it empty to use the beginning of the post. {form.excerpt.length}/300</p>
          </div>

          <div className={box}>
            <h2 className={boxTitle}>Search engines and sharing</h2>
            <div className="mt-4 grid gap-5">
              <div>
                <label htmlFor="post-metaTitle" className={label}>
                  SEO title
                </label>
                <input {...text("metaTitle")} type="text" maxLength={120} placeholder={form.title || "Same as the title"} className={`${field} h-[44px]`} />
                <p className={hint}>Optional. About 60 characters show in Google. {form.metaTitle.length} used</p>
              </div>
              <div>
                <label htmlFor="post-metaDescription" className={label}>
                  Meta description
                </label>
                <textarea {...text("metaDescription")} rows={3} maxLength={320} placeholder={form.excerpt || "Same as the excerpt"} className={`${field} resize-y py-3`} />
                <p className={hint}>Optional. About 155 characters show in Google. {form.metaDescription.length} used</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6">
          <div className={box}>
            <h2 className={boxTitle}>Publish</h2>
            <p className="mt-2 text-[14.5px]">
              Status:{" "}
              <strong className="font-semibold text-cream">
                {!saved ? "Not saved yet" : !isPublished ? "Draft" : scheduled ? "Scheduled" : "Published"}
              </strong>
              {dirty && saved && <span className="text-heading"> · unsaved changes</span>}
            </p>
            <div className="mt-4">
              <label htmlFor="post-publishedAt" className={label}>
                Publish date
              </label>
              <input {...text("publishedAt")} type="datetime-local" className={`${field} h-[44px] [color-scheme:dark]`} />
              <p className={hint}>Empty means the moment you publish. A future date schedules the post.</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" disabled={pending} onClick={() => save("published")} className={button.gold}>
                {pending ? "Saving…" : isPublished ? "Update" : scheduled ? "Schedule" : "Publish"}
              </button>
              <button type="button" disabled={pending} onClick={() => save("draft")} className={button.outline}>
                {isPublished ? "Switch to draft" : "Save draft"}
              </button>
            </div>
            <div role="status" aria-live="polite">
              {notice && (
                <p className={`mt-4 text-[14.5px] font-semibold ${notice.ok ? "text-[#a5e8c0]" : "text-[#ffb3a5]"}`}>{notice.text}</p>
              )}
            </div>
            {saved && (
              <a href={`/blog/${saved.slug}`} target="_blank" className="mt-3 inline-block font-semibold text-heading underline underline-offset-4 hover:text-cream">
                {isPublished && !scheduled ? "View post" : "Preview"}
              </a>
            )}
          </div>

          <CoverField
            image={form.coverImage}
            alt={form.coverAlt}
            onImage={(coverImage) => update({ coverImage })}
            onAlt={(coverAlt) => update({ coverAlt })}
            className={box}
            titleClassName={boxTitle}
          />

          <div className={box}>
            <h2 className={boxTitle}>Category and tags</h2>
            <div className="mt-4">
              <label htmlFor="post-category" className={label}>
                Category
              </label>
              <input {...text("category")} type="text" list="post-categories" maxLength={60} placeholder="Science" className={`${field} h-[44px]`} />
              <datalist id="post-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              <p className={hint}>Pick one you already use or type a new one.</p>
            </div>
            <div className="mt-4">
              <label htmlFor="post-tags" className={label}>
                Tags
              </label>
              <input {...text("tags")} type="text" maxLength={400} placeholder="physics, fractals, nature" className={`${field} h-[44px]`} />
              <p className={hint}>Separate them with commas.</p>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}
