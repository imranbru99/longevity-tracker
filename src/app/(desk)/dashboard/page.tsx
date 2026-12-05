import Link from "next/link";
import { Disclaimer, PageIntro } from "@/components/bits";
import { ScoreBreakdown, ScoreLedger } from "@/components/score-view";
import { seesAllScores } from "@/lib/access";
import { formatDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { MAX_POINTS } from "@/lib/score";
import { scoreEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Worksheet" };

export default async function DashboardPage() {
  const user = await requireUser();
  const enabled = await scoreEnabled();
  const [latest, mine, recent] = await Promise.all([
    prisma.scoreEntry.findFirst({ where: { userId: user.id }, orderBy: { recordedOn: "desc" } }),
    prisma.scoreEntry.count({ where: { userId: user.id } }),
    seesAllScores(user)
      ? prisma.scoreEntry.findMany({
          orderBy: { recordedOn: "desc" },
          take: 5,
          include: { user: { select: { name: true, email: true } } },
        })
      : Promise.resolve([]),
  ]);

  return (
    <>
      <PageIntro
        kicker="Worksheet"
        title={`Hello, ${user.name.split(" ")[0]}.`}
        lede="This desk adds a lifestyle score from the point table. It does not estimate a biological age."
      />
      <Disclaimer />
      <div className="stat-row">
        <div className="panel stat">
          <span className="muted">Your sheets</span>
          <b>{mine}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Latest total</span>
          <b>{latest ? `${latest.points} / ${MAX_POINTS}` : "—"}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Latest date</span>
          <b>{latest ? formatDay(latest.recordedOn) : "—"}</b>
        </div>
        <div className="panel stat">
          <span className="muted">SCORE_LIFE</span>
          <b>{enabled ? "On" : "Off"}</b>
        </div>
      </div>
      <div className="row-actions" style={{ margin: "1rem 0" }}>
        <Link className="btn" href="/scores/new">
          New sheet
        </Link>
        <Link className="btn btn-ghost" href="/table">
          Point table
        </Link>
      </div>
      {latest ? (
        <section>
          <h2>Your latest sheet</h2>
          <ScoreBreakdown entry={latest} />
          <p>
            <Link className="text-link" href={`/scores/${latest.id}`}>
              Open the full sheet
            </Link>
          </p>
        </section>
      ) : (
        <p>You have no sheet yet. The seed member account starts with two.</p>
      )}
      {recent.length ? (
        <section style={{ marginTop: "1.5rem" }}>
          <h2>Recent sheets on this install</h2>
          <ScoreLedger rows={recent} basePath="/scores" showPerson />
        </section>
      ) : null}
    </>
  );
}
