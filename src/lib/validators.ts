import { parseDay, startOfDay } from "@/lib/dates";
import { scoreWorksheet, type ScoreInputs } from "@/lib/score";

export type ParsedScore = ScoreInputs & {
  recordedOn: Date;
  note: string;
  points: number;
  breakdown: string;
};

export function parseScore(formData: FormData): { ok: true; data: ParsedScore } | { ok: false; error: string } {
  const sleepHours = Number(formData.get("sleepHours"));
  const exerciseDays = Number(formData.get("exerciseDays"));
  const smokingRaw = String(formData.get("smoking") || "");
  const alcoholDays = Number(formData.get("alcoholDays"));
  const recordedOn = parseDay(String(formData.get("recordedOn") || ""));
  const note = String(formData.get("note") || "").trim().slice(0, 500);

  if (!recordedOn) return { ok: false, error: "Enter the calendar date for this sheet." };
  if (recordedOn.getTime() > startOfDay(new Date()).getTime()) {
    return { ok: false, error: "The date cannot be in the future." };
  }
  if (!Number.isFinite(sleepHours) || sleepHours < 0 || sleepHours > 24) {
    return { ok: false, error: "Sleep hours must be a number from 0 to 24." };
  }
  if (!whole(exerciseDays) || exerciseDays < 0 || exerciseDays > 7) {
    return { ok: false, error: "Exercise days must be a whole number from 0 to 7." };
  }
  if (smokingRaw !== "yes" && smokingRaw !== "no") {
    return { ok: false, error: "Mark smoking as yes or no." };
  }
  if (!whole(alcoholDays) || alcoholDays < 0 || alcoholDays > 7) {
    return { ok: false, error: "Alcohol days must be a whole number from 0 to 7." };
  }

  const smoking = smokingRaw === "yes";
  const inputs: ScoreInputs = {
    sleepHours: Math.round(sleepHours * 100) / 100,
    exerciseDays,
    smoking,
    alcoholDays,
  };
  const scored = scoreWorksheet(inputs);
  return {
    ok: true,
    data: {
      ...inputs,
      recordedOn,
      note,
      points: scored.points,
      breakdown: JSON.stringify(scored.lines),
    },
  };
}

function whole(value: number) {
  return Number.isFinite(value) && Math.abs(value - Math.round(value)) < 0.001;
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return "/dashboard";
  }
  return value;
}
