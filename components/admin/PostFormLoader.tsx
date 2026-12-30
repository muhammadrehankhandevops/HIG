"use client";

import dynamic from "next/dynamic";

/* CKEditor needs a real browser, and the publish date is shown in the author's own time zone,
   so the whole form renders in the browser only. */
const PostFormLoader = dynamic(() => import("./PostForm"), {
  ssr: false,
  loading: () => <p className="py-24 text-center text-body/70">Loading the editor…</p>,
});

export default PostFormLoader;
