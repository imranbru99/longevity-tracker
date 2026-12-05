import { NextResponse } from "next/server";
import { getSessionUser } from "@/server/session";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { MAX_POINTS, scoreWorksheet } from "@/lib/score";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where = scope === "all" ? {} : { userId: user.id };
  if (scope === "all" && !can(user, "export.scores") && !can(user, "scores.read.all")) {
    return new NextResponse("Not allowed", { status: 403 });
  }
  const rows = await prisma.scoreEntry.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
  });
  const csv = toCsv([
    [
      "date",
      "sleep_hours",
      "sleep_points",
      "exercise_days",
      "exercise_points",
      "smoking",
      "smoking_points",
      "alcohol_days",
      "alcohol_points",
      "points",
      "max_points",
      "mark",
      "note",
      "person",
      "email",
    ],
    ...rows.map((row) => {
      const scored = scoreWorksheet(row);
      return [
        isoDate(row.recordedOn),
        row.sleepHours,
        scored.lines[0].points,
        row.exerciseDays,
        scored.lines[1].points,
        row.smoking ? "yes" : "no",
        scored.lines[2].points,
        row.alcoholDays,
        scored.lines[3].points,
        scored.points,
        MAX_POINTS,
        scored.band.label,
        row.note,
        row.user.name,
        row.user.email,
      ];
    }),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="yearmark-scores.csv"',
    },
  });
}
