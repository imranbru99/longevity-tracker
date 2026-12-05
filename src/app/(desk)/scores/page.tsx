import Link from "next/link";
import { Empty, PageIntro, SavedNote } from "@/components/bits";
import { ScoreLedger } from "@/components/score-view";
import { canReadScores, scoreWhere, seesAllScores } from "@/lib/access";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Scores" };

export default async function ScoresPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  if (!canReadScores(user)) {
    return <PageIntro kicker="Scores" title="Your role cannot read sheets." />;
  }
  const rows = await prisma.scoreEntry.findMany({
    where: scoreWhere(user),
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <PageIntro
        kicker="Scores"
        title={seesAllScores(user) ? "Every sheet on the desk." : "Your lifestyle scores."}
        lede="Each row is one saved worksheet. Points are the published table, not a biological age."
      />
      <SavedNote flag={one(query.saved)} text="The sheet list is up to date." />
      <p>
        <Link className="btn" href="/scores/new">
          New sheet
        </Link>
      </p>
      {rows.length === 0 ? (
        <Empty title="No sheets yet" body="Save the four lines and the desk will add the points." href="/scores/new" action="Start a sheet" />
      ) : (
        <ScoreLedger rows={rows} basePath="/scores" showPerson={seesAllScores(user)} />
      )}
    </>
  );
}
