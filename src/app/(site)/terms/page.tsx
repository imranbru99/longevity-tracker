import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Terms"
        title="Use the worksheet as a worksheet."
        lede="By opening an account you agree to type your own lines and to read the total as a lifestyle score from the published table."
      />
      <Disclaimer />
      <p>
        You are responsible for the numbers you enter. Yearmark does not check them against a device, a lab, or a
        clinician. The point table can change only when the software changes, and the method page is the description of
        the table in this version.
      </p>
      <p>
        Do not use a mark name to decide medication, to judge someone else’s health, or to claim an age. Staff tools are
        for people invited to the desk. Abusing another person’s sheet, or trying to widen your role, is outside these
        terms.
      </p>
      <p>
        The journal, quotes, and pricing cards are content for this install. Pricing cards do not start a paid
        subscription here. The app is provided as a working desk, and a failed page should be reported rather than
        treated as a score.
      </p>
    </div>
  );
}
