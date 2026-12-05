import Link from "next/link";
import { Empty, PageIntro, SavedNote } from "@/components/bits";
import { ScoreLedger } from "@/components/score-view";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All scores" };

export default async function AdminScoresPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("scores.read.all");
  const query = await searchParams;
  const rows = await prisma.scoreEntry.findMany({
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <PageIntro kicker="Scores" title="Every lifestyle score." lede="Open a row to see the point lines. Removal still asks for confirmation." />
      <SavedNote flag={one(query.saved)} text="The register was updated." />
      <p>
        <Link className="btn" href="/admin/scores/new">
          New sheet
        </Link>
      </p>
      {rows.length === 0 ? (
        <Empty title="No sheets" body="The seed writes two sheets for the member account." href="/admin/scores/new" action="Add a sheet" />
      ) : (
        <ScoreLedger rows={rows} basePath="/admin/scores" showPerson />
      )}
    </>
  );
}
