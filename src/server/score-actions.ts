"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditScore, canWriteAll, canWriteScores, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueScoreLife } from "@/lib/jobs";
import { scoreEnabled } from "@/lib/settings";
import type { FormState } from "@/lib/types";
import { parseScore } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/scores");
  revalidatePath("/marks");
  revalidatePath("/calendar");
  revalidatePath("/table");
  revalidatePath("/admin");
  revalidatePath("/admin/scores");
  revalidatePath("/admin/ledger");
}

async function queueScore(entryId: string, actorId: string) {
  if (!(await scoreEnabled())) return;
  await enqueueScoreLife(entryId, actorId);
}

export async function saveScore(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteScores(actor)) return { error: "Your role cannot add lifestyle scores." };

  const parsed = parseScore(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };
  const returnTo = String(formData.get("returnTo") || "") === "admin" ? "admin" : "desk";

  if (id) {
    const existing = await prisma.scoreEntry.findUnique({ where: { id } });
    if (!existing) return { error: "That sheet is no longer on the desk." };
    if (!canEditScore(actor, existing.userId)) return { error: "You can edit only your own sheets." };
    const userId = canWriteAll(actor) ? ownerId : existing.userId;
    await prisma.scoreEntry.update({
      where: { id },
      data: { ...parsed.data, userId },
    });
    await writeAudit(actor.id, "score.update", "ScoreEntry", id, `Updated a sheet dated ${parsed.data.recordedOn.toDateString()}.`);
    await queueScore(id, actor.id);
    refresh();
    redirect(returnTo === "admin" ? `/admin/scores/${id}?saved=1` : `/scores/${id}?saved=1`);
  }

  const created = await prisma.scoreEntry.create({
    data: { ...parsed.data, userId: ownerId },
  });
  await writeAudit(actor.id, "score.create", "ScoreEntry", created.id, `Recorded a lifestyle score of ${created.points}.`);
  await queueScore(created.id, actor.id);
  refresh();
  redirect(returnTo === "admin" ? `/admin/scores/${created.id}?saved=1` : `/scores/${created.id}?saved=1`);
}

export async function deleteScore(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const returnTo = String(formData.get("returnTo") || "") === "admin" ? "admin" : "desk";
  const back = returnTo === "admin" ? `/admin/scores/${id}` : `/scores/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.scoreEntry.findUnique({ where: { id } });
  if (!existing) redirect(returnTo === "admin" ? "/admin/scores" : "/scores");
  if (!canEditScore(actor, existing.userId)) redirect("/forbidden");
  await prisma.scoreEntry.delete({ where: { id } });
  await writeAudit(actor.id, "score.delete", "ScoreEntry", id, "Removed a lifestyle score sheet.");
  refresh();
  redirect(returnTo === "admin" ? "/admin/scores?saved=1" : "/scores?saved=1");
}
