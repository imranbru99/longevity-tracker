import Link from "next/link";
import { formatDay } from "@/lib/dates";
import { bandFor, MAX_POINTS, scoreWorksheet } from "@/lib/score";

export type ScoreListRow = {
  id: string;
  recordedOn: Date;
  sleepHours: number;
  exerciseDays: number;
  smoking: boolean;
  alcoholDays: number;
  points: number;
  note: string;
  user?: { name: string; email: string };
};

export function ScoreLedger({
  rows,
  basePath,
  showPerson = false,
}: {
  rows: ScoreListRow[];
  basePath: string;
  showPerson?: boolean;
}) {
  return (
    <table className="ledger">
      <thead>
        <tr>
          <th>Date</th>
          {showPerson ? <th>Person</th> : null}
          <th>Sleep</th>
          <th>Exercise</th>
          <th>Smoking</th>
          <th>Alcohol</th>
          <th>Score</th>
          <th>Mark</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const scored = scoreWorksheet(row);
          const band = bandFor(row.points);
          return (
            <tr key={row.id}>
              <td>
                <Link href={`${basePath}/${row.id}`}>{formatDay(row.recordedOn)}</Link>
              </td>
              {showPerson ? <td>{row.user?.name}</td> : null}
              <td>
                {row.sleepHours} h · {scored.lines[0].points}
              </td>
              <td>
                {row.exerciseDays} d · {scored.lines[1].points}
              </td>
              <td>
                {row.smoking ? "Yes" : "No"} · {scored.lines[2].points}
              </td>
              <td>
                {row.alcoholDays} d · {scored.lines[3].points}
              </td>
              <td>
                {row.points} / {MAX_POINTS}
              </td>
              <td>
                <span className={`mark mark-${band.key}`}>{band.label}</span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function ScoreBreakdown({
  entry,
}: {
  entry: {
    sleepHours: number;
    exerciseDays: number;
    smoking: boolean;
    alcoholDays: number;
    points: number;
    note: string;
  };
}) {
  const scored = scoreWorksheet(entry);
  return (
    <div className="stack">
      <div className="stat-row">
        <div className="panel stat">
          <span className="muted">Lifestyle score</span>
          <b>
            {entry.points} / {MAX_POINTS}
          </b>
        </div>
        <div className="panel stat">
          <span className="muted">Mark</span>
          <b>{scored.band.label}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Table check</span>
          <b>{scored.points === entry.points ? "Matches" : `Now ${scored.points}`}</b>
        </div>
        <div className="panel stat">
          <span className="muted">Band</span>
          <b>
            {scored.band.min}–{scored.band.max}
          </b>
        </div>
      </div>
      <table className="ledger">
        <thead>
          <tr>
            <th>Line</th>
            <th>You entered</th>
            <th>Rule that matched</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {scored.lines.map((line) => (
            <tr key={line.key}>
              <td>{line.label}</td>
              <td>{line.input}</td>
              <td>{line.rule}</td>
              <td>
                {line.points} / {line.max}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {entry.note ? (
        <p>
          <strong>Note. </strong>
          {entry.note}
        </p>
      ) : null}
      <p className="muted">{scored.band.blurb}</p>
    </div>
  );
}
