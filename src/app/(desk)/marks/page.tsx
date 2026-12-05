import { Disclaimer, PageIntro } from "@/components/bits";
import { scoreWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { BANDS, bandFor } from "@/lib/score";
import { requireUser } from "@/server/session";

export const metadata = { title: "Marks" };

export default async function MarksPage() {
  const user = await requireUser();
  const rows = await prisma.scoreEntry.findMany({ where: scoreWhere(user), select: { points: true } });
  const counts = BANDS.map((band) => ({
    ...band,
    count: rows.filter((row) => bandFor(row.points).key === band.key).length,
  }));
  const max = Math.max(1, ...counts.map((band) => band.count));
  return (
    <>
      <PageIntro
        kicker="Marks"
        title="How your sheets sit in the bands."
        lede="Each mark is a name for a point range. The bars count sheets you are allowed to see. They are not a biological age."
      />
      <Disclaimer />
      <ul className="bars">
        {counts.map((band) => (
          <li key={band.key}>
            <div className="bar-meta">
              <span>
                {band.label} · {band.min}–{band.max}
              </span>
              <span>{band.count}</span>
            </div>
            <div className="track" aria-hidden="true">
              <div className="fill" style={{ width: `${(band.count / max) * 100}%` }} />
            </div>
            <p className="muted">{band.blurb}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
