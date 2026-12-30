"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteBlogPost, setBlogPostStatus } from "@/app/admin/actions";
import type { PostStatus } from "@/lib/blog/posts";

const act = "cursor-pointer text-[14.5px] font-semibold text-heading transition-colors hover:text-cream disabled:cursor-default disabled:opacity-50";

/** Edit / View / Publish / Delete for one row of the post list. Delete asks once more, in place. */
export default function PostActions({ id, slug, title, status, live }: { id: string; slug: string; title: string; status: PostStatus; live: boolean }) {
  const [pending, start] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  if (confirming) {
    return (
      <div role="group" aria-label={`Delete “${title}”?`} className="flex flex-wrap items-center gap-x-4 gap-y-2 md:w-[250px] md:justify-end">
        <span className="text-[14.5px] font-semibold text-cream">Delete for good?</span>
        <button type="button" disabled={pending} onClick={() => start(() => deleteBlogPost(id))} className={`${act} !text-[#ffb3a5]`}>
          {pending ? "Deleting…" : "Yes, delete"}
        </button>
        <button type="button" disabled={pending} onClick={() => setConfirming(false)} className={act}>
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:w-[250px] md:justify-end">
      <Link href={`/admin/posts/${id}`} className={act}>
        Edit
      </Link>
      <a href={`/blog/${slug}`} target="_blank" className={act}>
        {live ? "View" : "Preview"}
      </a>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(async () => setError((await setBlogPostStatus(id, status === "draft" ? "published" : "draft")).error))
        }
        className={act}
      >
        {status === "draft" ? "Publish" : "Unpublish"}
      </button>
      <button type="button" disabled={pending} onClick={() => setConfirming(true)} className={`${act} !text-[#ffb3a5]`}>
        Delete
      </button>
      {error && (
        <p role="alert" className="w-full text-[13.5px] font-semibold text-[#ffb3a5] md:text-right">
          {error}
        </p>
      )}
    </div>
  );
}
