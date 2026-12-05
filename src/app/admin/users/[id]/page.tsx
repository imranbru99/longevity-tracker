import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { can } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";
import { notFound } from "next/navigation";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const writable = can(actor, "users.write") && (actor.role === "ADMIN" || person.role.name !== "ADMIN");
  return (
    <>
      <PageIntro kicker={person.role.name} title={person.name} lede={person.email} />
      <SavedNote flag={one(query.saved)} text="Account saved." />
      <ErrorNote text={queryError(one(query.error))} />
      {writable ? <UserForm user={person} roles={roles} /> : <p>This admin account can be edited by an admin.</p>}
      {can(actor, "users.delete") ? (
        <form action={deleteUser} className="panel" style={{ marginTop: "1rem" }}>
          <h2>Delete account</h2>
          <p>This removes the person, their sheets, and their notices. Staff do not see this form.</p>
          <input type="hidden" name="id" value={person.id} />
          <label>
            <span style={{ display: "flex", gap: "0.4rem" }}>
              <input type="checkbox" name="confirm" /> I understand this cannot be undone
            </span>
          </label>
          <button className="btn btn-stone" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Deleting accounts is limited to admins.</p>
      )}
    </>
  );
}
