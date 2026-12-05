import { notFound } from "next/navigation";
import { Disclaimer, PageIntro } from "@/components/bits";
import { ScoreForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit sheet" };

export default async function AdminEditScorePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("scores.write.all");
  const { id } = await params;
  const entry = await prisma.scoreEntry.findUnique({ where: { id } });
  if (!entry) notFound();
  const owners = await activePeople();
  return (
    <>
      <PageIntro kicker="Edit" title="Update this sheet." />
      <Disclaimer />
      <ScoreForm score={entry} owners={owners} canAssign defaultOwnerId={entry.userId} returnTo="admin" />
    </>
  );
}
