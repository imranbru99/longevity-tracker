import Link from "next/link";
import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "Guide" };

export default function GuidePage() {
  return (
    <>
      <PageIntro
        kicker="Guide"
        title="How to use the desk without guessing."
        lede="A short brief for members and for people who share the workshop."
      />
      <Disclaimer />
      <div className="prose">
        <h2>Members</h2>
        <p>
          Open a new sheet, type the four lines, and save. The detail page shows which rule matched. Your CSV is only
          your rows. You cannot open another person’s sheet.
        </p>
        <h2>Staff</h2>
        <p>
          Staff can read and edit sheets, run SCORE_LIFE, edit the journal, and read the audit log. Staff cannot edit
          role permissions and cannot delete accounts. Those controls stay on the admin role. Staff also cannot assign
          or edit an admin account.
        </p>
        <h2>The flag</h2>
        <p>
          scoreEnabled lives in workshop settings. When it is false, saving still stores the lifestyle score from the
          table, but a SCORE_LIFE job fails with a clear message and does not send a notice.
        </p>
        <p>
          <Link className="text-link" href="/method">
            Public point table
          </Link>
        </p>
      </div>
    </>
  );
}
