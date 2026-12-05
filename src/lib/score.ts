export const MAX_POINTS = 8;

export const SLEEP_RULES = [
  { label: "7 or more hours", points: 2, detail: "7.0 hours or longer, including a full day of 24." },
  { label: "6 to under 7 hours", points: 1, detail: "From 6.0 inclusive up to, but not including, 7.0." },
  { label: "Under 6 hours", points: 0, detail: "Anything below 6.0 hours, including zero." },
] as const;

export const EXERCISE_RULES = [
  { label: "4 to 7 days", points: 2, detail: "Exercise on four, five, six, or seven days of the week." },
  { label: "2 or 3 days", points: 1, detail: "Exercise on two or three days." },
  { label: "0 or 1 day", points: 0, detail: "No exercise day, or a single day." },
] as const;

export const SMOKING_RULES = [
  { label: "No", points: 2, detail: "Smoking is marked no on this sheet." },
  { label: "Yes", points: 0, detail: "Smoking is marked yes on this sheet." },
] as const;

export const ALCOHOL_RULES = [
  { label: "0 or 1 day", points: 2, detail: "Alcohol on none or one day of the week." },
  { label: "2 or 3 days", points: 1, detail: "Alcohol on two or three days." },
  { label: "4 to 7 days", points: 0, detail: "Alcohol on four or more days." },
] as const;

export const BANDS = [
  { min: 7, max: 8, key: "olive", label: "Olive mark", blurb: "7 or 8 points. Most lines sit on the top row of the table." },
  { min: 5, max: 6, key: "stone", label: "Stone mark", blurb: "5 or 6 points. A mixed sheet." },
  { min: 3, max: 4, key: "pale", label: "Pale mark", blurb: "3 or 4 points. Several lines sit lower on the table." },
  { min: 0, max: 2, key: "open", label: "Open mark", blurb: "0, 1, or 2 points. Most lines sit on the bottom row." },
] as const;

export type BandKey = (typeof BANDS)[number]["key"];

export type ScoreInputs = {
  sleepHours: number;
  exerciseDays: number;
  smoking: boolean;
  alcoholDays: number;
};

export type ScoreLine = {
  key: "sleep" | "exercise" | "smoking" | "alcohol";
  label: string;
  input: string;
  points: number;
  max: number;
  rule: string;
};

export function sleepPoints(hours: number) {
  if (hours >= 7) return { points: 2, rule: SLEEP_RULES[0].label };
  if (hours >= 6) return { points: 1, rule: SLEEP_RULES[1].label };
  return { points: 0, rule: SLEEP_RULES[2].label };
}

export function exercisePoints(days: number) {
  if (days >= 4) return { points: 2, rule: EXERCISE_RULES[0].label };
  if (days >= 2) return { points: 1, rule: EXERCISE_RULES[1].label };
  return { points: 0, rule: EXERCISE_RULES[2].label };
}

export function smokingPoints(smoking: boolean) {
  if (smoking) return { points: 0, rule: SMOKING_RULES[1].label };
  return { points: 2, rule: SMOKING_RULES[0].label };
}

export function alcoholPoints(days: number) {
  if (days <= 1) return { points: 2, rule: ALCOHOL_RULES[0].label };
  if (days <= 3) return { points: 1, rule: ALCOHOL_RULES[1].label };
  return { points: 0, rule: ALCOHOL_RULES[2].label };
}

export function bandFor(points: number) {
  return BANDS.find((band) => points >= band.min && points <= band.max) ?? BANDS[BANDS.length - 1];
}

export function scoreWorksheet(input: ScoreInputs) {
  const sleep = sleepPoints(input.sleepHours);
  const exercise = exercisePoints(input.exerciseDays);
  const smoking = smokingPoints(input.smoking);
  const alcohol = alcoholPoints(input.alcoholDays);
  const lines: ScoreLine[] = [
    {
      key: "sleep",
      label: "Sleep",
      input: `${trimNumber(input.sleepHours)} hours`,
      points: sleep.points,
      max: 2,
      rule: sleep.rule,
    },
    {
      key: "exercise",
      label: "Exercise",
      input: `${input.exerciseDays} day${input.exerciseDays === 1 ? "" : "s"}`,
      points: exercise.points,
      max: 2,
      rule: exercise.rule,
    },
    {
      key: "smoking",
      label: "Smoking",
      input: input.smoking ? "Yes" : "No",
      points: smoking.points,
      max: 2,
      rule: smoking.rule,
    },
    {
      key: "alcohol",
      label: "Alcohol",
      input: `${input.alcoholDays} day${input.alcoholDays === 1 ? "" : "s"}`,
      points: alcohol.points,
      max: 2,
      rule: alcohol.rule,
    },
  ];
  const points = lines.reduce((sum, line) => sum + line.points, 0);
  return { points, lines, band: bandFor(points) };
}

export function parseBreakdown(raw: string): ScoreLine[] | null {
  try {
    const value = JSON.parse(raw) as ScoreLine[];
    if (!Array.isArray(value)) return null;
    return value;
  } catch {
    return null;
  }
}

function trimNumber(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 100) / 100);
}
