import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "FAQ" };

const FAQ = [
  {
    q: "Is the lifestyle score a biological age?",
    a: "No. Yearmark never reports a biological age. The number is the sum of four published rows, from 0 to 8.",
  },
  {
    q: "What does 7 or more sleep hours score?",
    a: "2 points. From 6.0 up to but not including 7.0 scores 1. Under 6.0 scores 0.",
  },
  {
    q: "Who can delete my account?",
    a: "An admin. Staff can edit many desk records, but staff cannot delete users and cannot change role permissions.",
  },
  {
    q: "What is SCORE_LIFE?",
    a: "A job type. It re-adds the point table for one sheet, stores the same total, and can leave a notice if you asked for one. It runs only when scoreEnabled is true.",
  },
  {
    q: "Can two sheets share a date?",
    a: "Yes. Each save is its own row. The calendar shows every sheet that lands on that day.",
  },
  {
    q: "Does Yearmark take payment?",
    a: "Not in this install. The pricing page describes tiers. It does not charge a card.",
  },
];

export default function FaqPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="FAQ" title="Short answers from the desk." />
      <Disclaimer />
      <div className="stack">
        {FAQ.map((item) => (
          <article className="panel" key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
