import { Empty, PageIntro } from "@/components/bits";
import { formatDayTime } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage() {
  const user = await requireUser();
  const notices = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const unread = notices.filter((notice) => !notice.read).length;
  return (
    <>
      <PageIntro
        kicker="Notices"
        title="What the desk has told you."
        lede="SCORE_LIFE leaves a notice when your account asks for one. A notice repeats the lifestyle score. It is not a biological age."
      />
      {unread > 0 ? (
        <form action={markAllNotifications}>
          <button className="btn btn-ghost" type="submit">
            Mark {unread} read
          </button>
        </form>
      ) : null}
      {notices.length === 0 ? (
        <Empty title="No notices" body="Save a sheet while scoring is on, and a confirmation can land here." />
      ) : (
        <div className="stack" style={{ marginTop: "1rem" }}>
          {notices.map((notice) => (
            <article className="panel" key={notice.id}>
              <p className="kicker">{notice.read ? "Read" : "New"}</p>
              <h2>{notice.title}</h2>
              <p>{notice.body}</p>
              <p className="muted">{formatDayTime(notice.createdAt)}</p>
              {notice.read ? null : (
                <form action={markNotification}>
                  <input type="hidden" name="id" value={notice.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
