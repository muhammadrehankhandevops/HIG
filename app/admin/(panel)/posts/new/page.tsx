import PostFormLoader from "@/components/admin/PostFormLoader";
import { requireAdmin } from "@/lib/admin/auth";
import { listCategories } from "@/lib/blog/posts";

export const instant = false;

export default async function Page() {
  await requireAdmin();
  return (
    <PostFormLoader post={null} categories={await listCategories()} licenseKey={process.env.CKEDITOR_LICENSE_KEY || "GPL"} />
  );
}
