import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import type { Prisma } from "@prisma/client";

export function seesAllScores(user: SessionUser) {
  return can(user, "scores.read.all");
}

export function canWriteAll(user: SessionUser) {
  return can(user, "scores.write.all");
}

export function canWriteScores(user: SessionUser) {
  return can(user, "scores.write.own") || can(user, "scores.write.all");
}

export function canReadScores(user: SessionUser) {
  return can(user, "scores.read.own") || can(user, "scores.read.all");
}

export function scoreWhere(user: SessionUser): Prisma.ScoreEntryWhereInput {
  return seesAllScores(user) ? {} : { userId: user.id };
}

export function canEditScore(user: SessionUser, ownerId: string) {
  if (canWriteAll(user)) return true;
  return can(user, "scores.write.own") && user.id === ownerId;
}

export function canViewScore(user: SessionUser, ownerId: string) {
  if (seesAllScores(user)) return true;
  return can(user, "scores.read.own") && user.id === ownerId;
}

export async function resolveOwnerId(actor: SessionUser, requested: string) {
  if (!canWriteAll(actor)) return actor.id;
  const id = requested || actor.id;
  const owner = await prisma.user.findFirst({ where: { id, active: true } });
  return owner?.id ?? null;
}

export async function activePeople() {
  return prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}
