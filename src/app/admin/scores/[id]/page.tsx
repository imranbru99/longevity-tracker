import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer, ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { ScoreBreakdown } from "@/components/score-view";
import { formatDay, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { can } from "@/lib/permissions";
import { deleteScore } from "@/server/score-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Score sheet" };

export default async function AdminScorePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("scores.read.all");
  const { id } = await params;
  const query = await searchParams;
  const entry = await prisma.scoreEntry.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!entry) notFound();
  return (
    <>
      <PageIntro kicker="Score sheet" title={`${formatDay(entry.recordedOn)} · ${entry.user.name}`} lede={entry.user.email} />
      <SavedNote flag={one(query.saved)} text="Saved. SCORE_LIFE is queued when the flag is on." />
      <ErrorNote text={queryError(one(query.error))} />
      <Disclaimer />
      <ScoreBreakdown entry={entry} />
      {can(actor, "scores.write.all") ? (
        <div className="row-actions" style={{ marginTop: "1rem" }}>
          <Link className="btn" href={`/admin/scores/${entry.id}/edit`}>
            Edit
          </Link>
          <form action={deleteScore} className="row-actions">
            <input type="hidden" name="id" value={entry.id} />
            <input type="hidden" name="returnTo" value="admin" />
            <label>
              <span style={{ display: "flex", gap: "0.4rem" }}>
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
