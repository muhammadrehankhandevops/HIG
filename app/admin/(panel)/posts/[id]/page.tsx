import { notFound } from "next/navigation";
import PostFormLoader from "@/components/admin/PostFormLoader";
import { requireAdmin } from "@/lib/admin/auth";
import { getPostById, listCategories } from "@/lib/blog/posts";

export const instant = false;

export default async function Page({ params }: PageProps<"/admin/posts/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();
  return (
    <PostFormLoader
      key={post.id}
      post={post}
      categories={await listCategories()}
      licenseKey={process.env.CKEDITOR_LICENSE_KEY || "GPL"}
    />
  );
}
