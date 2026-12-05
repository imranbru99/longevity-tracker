import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Privacy"
        title="What this install keeps."
        lede="Yearmark stores account details and the four worksheet lines you type. It is a local desk, not a clinic record system."
      />
      <p>
        An account holds a name, email, optional phone and address, a role, and a password hash made with bcrypt. The
        session cookie is httpOnly and lasts seven days. Yearmark does not sell the sheet and does not use it to estimate
        a biological age.
      </p>
      <p>
        A score sheet stores sleep hours, exercise days, smoking yes or no, alcohol days, the point total, the line
        breakdown, an optional note, and the date. Notices and the audit log record desk actions such as sign-in, edits,
        and SCORE_LIFE runs.
      </p>
      <p>
        Contact messages keep the name, email, subject, and body you send. Staff with the messages permission can read
        them. An admin can remove an account, which removes that person’s sheets and notices. Staff cannot delete
        accounts.
      </p>
      <p>
        The database is SQLite on the machine that runs this install. If you want a row removed and you cannot delete it
        yourself, write through the contact form. This page is the practice for this app. It is not a promise of a
        regulated health-data program.
      </p>
    </div>
  );
}
