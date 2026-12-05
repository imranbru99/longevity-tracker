import { PageIntro, SavedNote } from "@/components/bits";
import { PasswordForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { scoreEnabled, publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const [enabled, brand] = await Promise.all([scoreEnabled(), publicBrand()]);
  return (
    <>
      <PageIntro kicker="Settings" title="Password and the scoring flag." lede={`${brand.deskName} is the name of this install. The flag is changed in the workshop.`} />
      <SavedNote flag={one(query.saved)} text="Password updated." />
      <div className="split">
        <PasswordForm />
        <aside className="panel">
          <h2>scoreEnabled</h2>
          <p>
            SCORE_LIFE is <strong>{enabled ? "on" : "off"}</strong> for {brand.companyName}.
          </p>
          <p className="muted">
            Signed in as {user.email}. Members can still save a sheet when the flag is off. The job will not confirm it
            until an admin turns scoring back on.
          </p>
        </aside>
      </div>
    </>
  );
}
