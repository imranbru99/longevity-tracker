import { PageIntro, SavedNote } from "@/components/bits";
import { formatDayTime, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { deleteNotification } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNotificationsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("notifications.read");
  const query = await searchParams;
  const notices = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <PageIntro kicker="Notices" title="Notices across accounts." />
      <SavedNote flag={one(query.saved)} text="Notice removed." />
      <div className="stack">
        {notices.map((notice) => (
          <article className="panel" key={notice.id}>
            <p className="kicker">
              {notice.read ? "Read" : "Unread"} · {notice.user.name}
            </p>
            <h2>{notice.title}</h2>
            <p>{notice.body}</p>
            <p className="muted">{formatDayTime(notice.createdAt)}</p>
            <form action={deleteNotification}>
              <input type="hidden" name="id" value={notice.id} />
              <button className="btn btn-ghost" type="submit">
                Remove
              </button>
            </form>
          </article>
        ))}
        {notices.length === 0 ? <p>No notices yet.</p> : null}
      </div>
    </>
  );
}
