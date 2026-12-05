import Link from "next/link";
import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "How it works" };

export default function HowPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="How it works"
        title="Type four lines. Read the sum."
        lede="The worksheet does not infer a missing night or a missed walk. Blank weeks are simply weeks you have not saved."
      />
      <Disclaimer />
      <ol>
        <li>Create an account or sign in.</li>
        <li>Enter sleep hours (0 to 24), exercise days (0 to 7), smoking yes or no, and alcohol days (0 to 7).</li>
        <li>Pick the date the sheet belongs to. Future dates are refused.</li>
        <li>Save. The server adds the points from the table and stores the total with a breakdown.</li>
        <li>If scoreEnabled is on, a SCORE_LIFE job is queued to confirm the same total and, if you allow notices, to tell you.</li>
        <li>Export a CSV when you want the rows in a file.</li>
      </ol>
      <p>
        The full rules sit on the{" "}
        <Link href="/method">point table</Link>. Mark names are explained on the <Link href="/bands">marks</Link> page.
      </p>
    </div>
  );
}
