import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { scoreEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Workshop" };

export default async function AdminHomePage() {
  const user = await requireDesk();
  const [people, sheets, jobs, unread, messages, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.scoreEntry.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.notification.count({ where: { read: false } }),
    prisma.contactMessage.count(),
    scoreEnabled(),
  ]);
  return (
    <>
      <PageIntro
        kicker="Workshop"
        title={`${user.role === "ADMIN" ? "Admin" : "Staff"} desk`}
        lede="Lifestyle scores, people, and the SCORE_LIFE queue. Staff cannot edit roles or delete accounts."
      />
      <div className="stat-row">
        <div className="panel stat">
          <span className="muted">People</span>
          <b>{people}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Sheets</span>
          <b>{sheets}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Pending jobs</span>
          <b>{jobs}</b>
        </div>
        <div className="panel stat">
          <span className="muted">scoreEnabled</span>
          <b>{enabled ? "On" : "Off"}</b>
        </div>
      </div>
      <p className="muted" style={{ marginTop: "0.8rem" }}>
        Unread notices: {unread}. Contact messages: {messages}.
      </p>
      <div className="row-actions">
        <Link className="btn" href="/admin/scores">
          Sheets
        </Link>
        <Link className="btn btn-ghost" href="/admin/jobs">
          Jobs
        </Link>
        <Link className="btn btn-ghost" href="/admin/ledger">
          Ledger
        </Link>
      </div>
    </>
  );
}
