import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.scores") || can(user, "scores.read.all");
  return (
    <>
      <PageIntro
        kicker="CSV"
        title="Take the sheets with you."
        lede="The file lists the date, each input, the points for that line, the lifestyle score, the mark, the note, and the person."
      />
      <div className="row-actions">
        <Link className="btn" href="/api/scores/export">
          Download my sheets
        </Link>
        {all ? (
          <Link className="btn btn-stone" href="/api/scores/export?scope=all">
            Download every sheet
          </Link>
        ) : null}
      </div>
      <p className="muted">
        Points in the file are re-added from the point table at download time, including the rule that 7 or more sleep
        hours = 2 points.
      </p>
    </>
  );
}
