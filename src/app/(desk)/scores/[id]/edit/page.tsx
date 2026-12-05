import { notFound } from "next/navigation";
import { Disclaimer, PageIntro } from "@/components/bits";
import { ScoreForm } from "@/components/forms";
import { activePeople, canEditScore, canWriteAll } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit sheet" };

export default async function EditScorePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const entry = await prisma.scoreEntry.findUnique({ where: { id } });
  if (!entry || !canEditScore(user, entry.userId)) notFound();
  const owners = canWriteAll(user) ? await activePeople() : [];
  return (
    <>
      <PageIntro kicker="Edit" title="Change the four lines." lede="Saving re-adds the point table and can queue SCORE_LIFE again." />
      <Disclaimer />
      <ScoreForm score={entry} owners={owners} canAssign={canWriteAll(user)} defaultOwnerId={entry.userId} returnTo="desk" />
    </>
  );
}
