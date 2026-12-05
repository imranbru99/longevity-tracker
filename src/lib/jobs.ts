import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { MAX_POINTS, scoreWorksheet } from "@/lib/score";
import { scoreEnabled } from "@/lib/settings";

export const SCORE_JOB = "SCORE_LIFE";

type ScorePayload = { entryId: string };

export function parseScorePayload(payload: string): ScorePayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed || typeof parsed !== "object" || typeof (parsed as ScorePayload).entryId !== "string") {
    throw new Error("SCORE_LIFE needs an entryId.");
  }
  const entryId = (parsed as ScorePayload).entryId.trim();
  if (!entryId) throw new Error("SCORE_LIFE needs an entryId.");
  return { entryId };
}

export async function applyScoreLife(entryId: string, actorId: string | null) {
  if (!(await scoreEnabled())) {
    throw new Error("Lifestyle scoring is turned off (scoreEnabled is false).");
  }
  const entry = await prisma.scoreEntry.findUnique({
    where: { id: entryId },
    include: { user: true },
  });
  if (!entry) throw new Error("Score entry was not found.");

  const scored = scoreWorksheet({
    sleepHours: entry.sleepHours,
    exerciseDays: entry.exerciseDays,
    smoking: entry.smoking,
    alcoholDays: entry.alcoholDays,
  });
  await prisma.scoreEntry.update({
    where: { id: entry.id },
    data: { points: scored.points, breakdown: JSON.stringify(scored.lines) },
  });
  if (entry.user.notifyOnScore) {
    await prisma.notification.create({
      data: {
        userId: entry.userId,
        title: `Lifestyle score ${scored.points} of ${MAX_POINTS}`,
        body: `${isoDate(entry.recordedOn)} is a ${scored.band.label}. ${scored.lines
          .map((line) => `${line.label} ${line.points}`)
          .join(", ")}. This is a worksheet total, not a biological age.`,
      },
    });
  }
  await writeAudit(
    actorId,
    "score.life",
    "ScoreEntry",
    entry.id,
    `${entry.user.email} ${isoDate(entry.recordedOn)} ${scored.points}/${MAX_POINTS} ${scored.band.label}.`,
  );
  return `SCORE_LIFE ${entry.user.email} ${isoDate(entry.recordedOn)} ${scored.points}/${MAX_POINTS} ${scored.band.label}`;
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== SCORE_JOB) {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseScorePayload(payload);
  return applyScoreLife(parsed.entryId, actorId);
}

export async function enqueueScoreLife(entryId: string, createdById: string) {
  const pending = await prisma.job.findMany({
    where: { type: SCORE_JOB, status: "pending" },
    select: { payload: true },
  });
  const duplicate = pending.some((job) => {
    try {
      return parseScorePayload(job.payload).entryId === entryId;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: SCORE_JOB,
      payload: JSON.stringify({ entryId }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
