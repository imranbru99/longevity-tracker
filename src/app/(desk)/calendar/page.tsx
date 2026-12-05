import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { scoreWhere } from "@/lib/access";
import { addDays, isoDate, monthLabel, one, startOfDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

function monthStart(value: string) {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const date = new Date(Number(match[1]), Number(match[2]) - 1, 1);
  if (Number.isNaN(date.getTime())) return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  return date;
}

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const start = monthStart(one(query.month));
  const end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
  const prev = new Date(start.getFullYear(), start.getMonth() - 1, 1);
  const next = new Date(start.getFullYear(), start.getMonth() + 1, 1);
  const rows = await prisma.scoreEntry.findMany({
    where: { ...scoreWhere(user), recordedOn: { gte: start, lte: end } },
    orderBy: { recordedOn: "asc" },
    include: { user: { select: { name: true } } },
  });
  const byDay = new Map<string, typeof rows>();
  for (const row of rows) {
    const key = isoDate(row.recordedOn);
    const list = byDay.get(key) ?? [];
    list.push(row);
    byDay.set(key, list);
  }
  const lead = start.getDay();
  const cells: Array<Date | null> = [...Array.from({ length: lead }, () => null)];
  for (let day = startOfDay(start); day.getTime() <= end.getTime(); day = addDays(day, 1)) {
    cells.push(day);
  }

  return (
    <>
      <PageIntro kicker="Calendar" title={monthLabel(start)} lede="Days with a saved sheet carry an olive edge. Empty days were not scored." />
      <div className="row-actions no-print">
        <Link className="btn btn-ghost" href={`/calendar?month=${isoDate(prev).slice(0, 7)}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/calendar?month=${isoDate(next).slice(0, 7)}`}>
          Next
        </Link>
      </div>
      <div className="month" style={{ marginTop: "0.8rem" }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label) => (
          <div className="day-head" key={label}>
            {label}
          </div>
        ))}
        {cells.map((day, index) => {
          if (!day) return <div className="day-cell" key={`blank-${index}`} />;
          const key = isoDate(day);
          const hits = byDay.get(key) ?? [];
          return (
            <div className={hits.length ? "day-cell has" : "day-cell"} key={key}>
              <strong>{day.getDate()}</strong>
              {hits.map((hit) => (
                <div key={hit.id}>
                  <Link href={`/scores/${hit.id}`}>
                    {hit.points} · {hit.user.name.split(" ")[0]}
                  </Link>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
