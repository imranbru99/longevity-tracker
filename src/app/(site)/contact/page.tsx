import { Disclaimer, PageIntro, SavedNote } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Contact" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const [user, brand] = await Promise.all([getSessionUser(), publicBrand()]);
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Contact"
        title="Write to the desk."
        lede={`Messages land in the workshop inbox. ${brand.supportEmail} is the address on this install. Yearmark does not give medical replies.`}
      />
      <SavedNote flag={one(query.saved)} text="The message is in the inbox." />
      <Disclaimer />
      <div className="split">
        <ContactForm name={user?.name || ""} email={user?.email || ""} />
        <aside className="panel">
          <h2>What to send</h2>
          <p>Questions about the point table, a broken sheet, or access for a staff account.</p>
          <p>Do not send clinical history expecting a reading. The desk will not interpret a lifestyle score as health status.</p>
          <p>
            Desk name: {brand.deskName}
            <br />
            {brand.supportEmail}
          </p>
        </aside>
      </div>
    </div>
  );
}
