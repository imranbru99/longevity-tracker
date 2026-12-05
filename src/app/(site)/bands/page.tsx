import { Disclaimer, PageIntro } from "@/components/bits";
import { BANDS, MAX_POINTS } from "@/lib/score";

export const metadata = { title: "Marks" };

export default function BandsPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Marks"
        title="Four names for the point bands."
        lede={`A mark is a label for a lifestyle score between 0 and ${MAX_POINTS}. It is not a biological age and not a grade from a clinician.`}
      />
      <Disclaimer />
      <div className="card-grid">
        {BANDS.map((band) => (
          <article className="card" key={band.key}>
            <p className={`mark mark-${band.key}`}>{band.label}</p>
            <h2>
              {band.min}–{band.max}
            </h2>
            <p>{band.blurb}</p>
          </article>
        ))}
      </div>
      <p style={{ marginTop: "1rem" }}>
        Olive is the top band because 7 and 8 are the only totals that need three or four lines on their highest row.
        Open is the bottom band. Moving between them is just a different sum on a later sheet.
      </p>
    </div>
  );
}
