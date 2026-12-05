import Link from "next/link";
import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "Worksheet" };

export default function WorksheetPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Worksheet"
        title="The four lines, before you sign in."
        lede="This page is the blank sheet. The signed-in desk is where a row is saved."
      />
      <Disclaimer />
      <table className="ledger">
        <thead>
          <tr>
            <th>Line</th>
            <th>What to write</th>
            <th>Allowed</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sleep hours</td>
            <td>How long you slept on the night you are marking, in hours.</td>
            <td>0 to 24</td>
          </tr>
          <tr>
            <td>Exercise days</td>
            <td>How many days this week you exercised, by your own definition of a session.</td>
            <td>Whole number, 0 to 7</td>
          </tr>
          <tr>
            <td>Smoking</td>
            <td>Yes if you are marking this sheet as smoking. No if you are not.</td>
            <td>Yes or no</td>
          </tr>
          <tr>
            <td>Alcohol days</td>
            <td>How many days this week included alcohol.</td>
            <td>Whole number, 0 to 7</td>
          </tr>
        </tbody>
      </table>
      <p>
        Points are not typed. They come from the <Link href="/method">point table</Link>. A saved row also keeps your
        note and the date.
      </p>
      <p>
        <Link className="btn" href="/register">
          Save a sheet
        </Link>
      </p>
    </div>
  );
}
