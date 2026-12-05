import { Disclaimer, PageIntro } from "@/components/bits";
import { ScoreForm } from "@/components/forms";
import { activePeople, canWriteAll, canWriteScores } from "@/lib/access";
import { requireUser } from "@/server/session";

export const metadata = { title: "New sheet" };

export default async function NewScorePage() {
  const user = await requireUser();
  if (!canWriteScores(user)) {
    return <PageIntro kicker="New sheet" title="Your role cannot add a sheet." />;
  }
  const owners = canWriteAll(user) ? await activePeople() : [];
  return (
    <>
      <PageIntro
        kicker="New sheet"
        title="Fill the four lines."
        lede="Sleep hours, exercise days, smoking, and alcohol days. The points are added when you save."
      />
      <Disclaimer />
      <ScoreForm owners={owners} canAssign={canWriteAll(user)} defaultOwnerId={user.id} returnTo="desk" />
    </>
  );
}
