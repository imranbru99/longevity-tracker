import { ALCOHOL_RULES, EXERCISE_RULES, MAX_POINTS, SLEEP_RULES, SMOKING_RULES } from "@/lib/score";

function Block({
  title,
  rows,
}: {
  title: string;
  rows: ReadonlyArray<{ label: string; points: number; detail: string }>;
}) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <table className="ledger rule-table">
        <thead>
          <tr>
            <th>Rule</th>
            <th>What it covers</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>{row.detail}</td>
              <td>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function PointTable() {
  return (
    <div className="stack">
      <p>
        Each line is worth 0, 1, or 2 points. The lifestyle score is the sum. The highest total is {MAX_POINTS}. Nothing
        is weighted in secret, and 7 or more sleep hours = 2 points.
      </p>
      <Block title="Sleep hours" rows={SLEEP_RULES} />
      <Block title="Weekly exercise days" rows={EXERCISE_RULES} />
      <Block title="Smoking" rows={SMOKING_RULES} />
      <Block title="Alcohol days" rows={ALCOHOL_RULES} />
    </div>
  );
}
