import { Disclaimer, PageIntro } from "@/components/bits";
import { ScoreForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New sheet" };

export default async function AdminNewScorePage() {
  const user = await requirePermission("scores.write.all");
  const owners = await activePeople();
  return (
    <>
      <PageIntro kicker="New sheet" title="Record a sheet for someone on the desk." />
      <Disclaimer />
      <ScoreForm owners={owners} canAssign defaultOwnerId={user.id} returnTo="admin" />
    </>
  );
}
