import { PageIntro } from "@/components/bits";
import { BANDS, bandFor, MAX_POINTS } from "@/lib/score";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Ledger" };

export default async function LedgerPage() {
  await requirePermission("scores.read.all");
  const rows = await prisma.scoreEntry.findMany({
    include: { user: { select: { name: true } } },
    orderBy: { recordedOn: "desc" },
  });
  const counts = BANDS.map((band) => ({
    ...band,
    count: rows.filter((row) => bandFor(row.points).key === band.key).length,
  }));
  const average = rows.length ? Math.round((rows.reduce((sum, row) => sum + row.points, 0) / rows.length) * 10) / 10 : 0;
  return (
    <>
      <PageIntro
        kicker="Ledger"
        title="Marks across the install."
        lede={`Mean lifestyle score ${average} of ${MAX_POINTS} across ${rows.length} sheets. This average is arithmetic. It is not a biological age.`}
      />
      <div className="stat-row">
        {counts.map((band) => (
          <div className="panel stat" key={band.key}>
            <span className="muted">{band.label}</span>
            <b>{band.count}</b>
          </div>
        ))}
      </div>
      <table className="ledger" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>Person</th>
            <th>Date</th>
            <th>Score</th>
            <th>Mark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.user.name}</td>
              <td>{row.recordedOn.toLocaleDateString("en-GB")}</td>
              <td>
                {row.points} / {MAX_POINTS}
              </td>
              <td>{bandFor(row.points).label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
