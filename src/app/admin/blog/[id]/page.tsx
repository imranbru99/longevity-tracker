import { notFound } from "next/navigation";
import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <PageIntro kicker="Journal" title={post.title} />
      <SavedNote flag={one(query.saved)} text="Post saved." />
      <ErrorNote text={queryError(one(query.error))} />
      <PostForm post={post} />
      <form action={deletePost} className="panel" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={post.id} />
        <label>
          <span style={{ display: "flex", gap: "0.4rem" }}>
            <input type="checkbox" name="confirm" /> Confirm deletion
          </span>
        </label>
        <button className="btn btn-stone" type="submit">
          Delete post
        </button>
      </form>
    </>
  );
}
