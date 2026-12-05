import { PageIntro, SavedNote } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <PageIntro kicker="Profile" title="The name on your sheets." lede="Email stays with the account. An admin can change it from the workshop." />
      <SavedNote flag={one(query.saved)} text="Profile saved." />
      <ProfileForm user={user} />
    </>
  );
}
