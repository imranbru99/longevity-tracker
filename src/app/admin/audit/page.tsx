import { PageIntro } from "@/components/bits";
import { formatDayTime } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Audit" };

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { actor: { select: { email: true } } },
  });
  return (
    <>
      <PageIntro kicker="Audit" title="What changed on the desk." lede="Sign-ins, sheet edits, role updates, and SCORE_LIFE runs are listed here." />
      <table className="ledger">
        <thead>
          <tr>
            <th>When</th>
            <th>Actor</th>
            <th>Action</th>
            <th>Detail</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{formatDayTime(row.createdAt)}</td>
              <td>{row.actor?.email || "—"}</td>
              <td>
                {row.action}
                <br />
                <span className="muted">{row.entity}</span>
              </td>
              <td>{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
