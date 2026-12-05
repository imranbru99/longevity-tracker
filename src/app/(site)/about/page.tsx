import { Disclaimer, PageIntro } from "@/components/bits";
import { publicBrand } from "@/lib/settings";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const brand = await publicBrand();
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="About"
        title="A stone post for four ordinary lines."
        lede={`${brand.companyName} keeps a lifestyle score the way a mason cuts a notch: the rule is on the post, and anyone can count the marks.`}
      />
      <Disclaimer />
      <div className="prose">
        <p>
          The desk started as a paper sheet in Frome. People wanted the week written down without a chart that claimed
          to know their age. Yearmark stores the four inputs, adds the published points, and names the band. That name
          — Olive, Stone, Pale, or Open — is a label for a point range. It is not a biological age.
        </p>
        <p>
          {brand.deskName} is the name of this install. Accounts belong to an admin, to staff, or to a member. Members
          see their own sheets. Staff can help with sheets, the journal, and the SCORE_LIFE queue. Staff cannot change
          what a role is allowed to do, and they cannot delete a person.
        </p>
        <p>
          Passwords are hashed. The session is a signed cookie. Scores, notices, and the audit trail sit in a local
          SQLite file for this install. There is no separate medical record and no claim that the total predicts
          illness.
        </p>
      </div>
    </div>
  );
}
