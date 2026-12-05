import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer, ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { ScoreBreakdown } from "@/components/score-view";
import { canEditScore, canViewScore } from "@/lib/access";
import { formatDay, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { deleteScore } from "@/server/score-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Score sheet" };

export default async function ScoreDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const entry = await prisma.scoreEntry.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!entry || !canViewScore(user, entry.userId)) notFound();
  const editable = canEditScore(user, entry.userId);
  return (
    <>
      <PageIntro
        kicker="Score sheet"
        title={`${formatDay(entry.recordedOn)} · ${entry.user.name}`}
        lede="The lines below are re-added from the point table so you can see which rule matched."
      />
      <SavedNote flag={one(query.saved)} text="The sheet was saved. A SCORE_LIFE job is queued when scoring is on." />
      <ErrorNote text={queryError(one(query.error))} />
      <Disclaimer />
      <ScoreBreakdown entry={entry} />
      {editable ? (
        <div className="row-actions" style={{ marginTop: "1rem" }}>
          <Link className="btn" href={`/scores/${entry.id}/edit`}>
            Edit
          </Link>
          <form action={deleteScore} className="row-actions">
            <input type="hidden" name="id" value={entry.id} />
            <input type="hidden" name="returnTo" value="desk" />
            <label>
              <span style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <input type="checkbox" name="confirm" /> Confirm removal
              </span>
            </label>
            <button className="btn btn-stone" type="submit">
              Remove sheet
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
