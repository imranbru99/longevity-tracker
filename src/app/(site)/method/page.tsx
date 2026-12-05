import { Disclaimer, PageIntro } from "@/components/bits";
import { PointTable } from "@/components/point-table";
import { BANDS, MAX_POINTS } from "@/lib/score";

export const metadata = { title: "Point table" };

export default function MethodPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Point table"
        title="Every point is written down."
        lede={`The lifestyle score is the sum of four lines. The maximum is ${MAX_POINTS}. Example: 7 or more sleep hours = 2 points.`}
      />
      <Disclaimer />
      <PointTable />
      <section className="panel" style={{ marginTop: "1rem" }}>
        <h2>Worked sheet</h2>
        <p>Sleep 7.5 hours matches “7 or more hours” and scores 2.</p>
        <p>Exercise on 4 days matches “4 to 7 days” and scores 2.</p>
        <p>Smoking marked no scores 2.</p>
        <p>Alcohol on 2 days matches “2 or 3 days” and scores 1.</p>
        <p>
          <strong>Total 7 of {MAX_POINTS}, an Olive mark.</strong> The same addition runs when you save and again inside
          SCORE_LIFE.
        </p>
      </section>
      <section style={{ marginTop: "1rem" }}>
        <h2>Mark names</h2>
        <ul>
          {BANDS.map((band) => (
            <li key={band.key}>
              {band.label}: {band.min} to {band.max}. {band.blurb}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
