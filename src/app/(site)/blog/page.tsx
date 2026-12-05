import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { formatDay } from "@/lib/dates";
import { prisma } from "@/lib/db";

export const metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Journal"
        title="Notes from the stone desk."
        lede="Short pieces about the point table, the mark names, and how a Sunday sheet is filled. None of them is medical advice."
      />
      <div className="stack">
        {posts.map((post) => (
          <article className="panel" key={post.id}>
            <p className="kicker">{formatDay(post.publishedAt)}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="muted">{post.authorName}</p>
          </article>
        ))}
        {posts.length === 0 ? <p>The journal is empty on this install.</p> : null}
      </div>
    </div>
  );
}
