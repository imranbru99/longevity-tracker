import Link from "next/link";
import { PageIntro, SavedNote } from "@/components/bits";
import { formatDay, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <PageIntro kicker="Journal" title="Posts on the public site." />
      <SavedNote flag={one(query.saved)} text="Journal updated." />
      <p>
        <Link className="btn" href="/admin/blog/new">
          New post
        </Link>
      </p>
      <table className="ledger">
        <thead>
          <tr>
            <th>Title</th>
            <th>Published</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>
                <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
              </td>
              <td>{post.published ? "Yes" : "Draft"}</td>
              <td>{formatDay(post.publishedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
