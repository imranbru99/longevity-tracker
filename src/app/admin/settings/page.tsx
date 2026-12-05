import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { one } from "@/lib/dates";
import { queryError } from "@/lib/messages";
import { getSetting } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const [companyName, supportEmail, deskName, scoreFlag] = await Promise.all([
    getSetting("companyName", "Yearmark"),
    getSetting("supportEmail", "hello@yearmark.test"),
    getSetting("deskName", "Frome desk"),
    getSetting("scoreEnabled", "true"),
  ]);
  return (
    <>
      <PageIntro
        kicker="Settings"
        title="Name the desk and the scoring flag."
        lede="scoreEnabled controls SCORE_LIFE. Turning it off does not erase sheets already saved."
      />
      <SavedNote flag={one(query.saved)} text="Settings saved." />
      <ErrorNote text={queryError(one(query.error))} />
      <form className="fields" action={saveSettings}>
        <label>
          Company name
          <input name="companyName" defaultValue={companyName} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={supportEmail} />
        </label>
        <label>
          Desk name
          <input name="deskName" defaultValue={deskName} />
        </label>
        <label>
          <span style={{ display: "flex", gap: "0.45rem" }}>
            <input type="checkbox" name="scoreEnabled" defaultChecked={scoreFlag === "true"} /> scoreEnabled
          </span>
        </label>
        <button className="btn" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
