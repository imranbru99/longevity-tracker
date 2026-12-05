import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { formatDayTime } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { deleteMessage } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <PageIntro kicker={formatDayTime(message.createdAt)} title={message.subject} lede={`${message.name} · ${message.email}`} />
      <article className="panel">
        <p>{message.message}</p>
      </article>
      <form action={deleteMessage} style={{ marginTop: "0.8rem" }}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn btn-stone" type="submit">
          Remove message
        </button>
      </form>
    </>
  );
}
