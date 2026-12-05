import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <>
      <PageIntro kicker="Journal" title="Write a note." lede={`Author defaults to ${actor.name} if you leave it blank.`} />
      <PostForm />
    </>
  );
}
