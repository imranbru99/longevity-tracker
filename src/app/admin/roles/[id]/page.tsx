import { notFound } from "next/navigation";
import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { can } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const editable = can(actor, "roles.write");
  return (
    <>
      <PageIntro kicker="Role" title={role.name} lede={role.description} />
      <SavedNote flag={one(query.saved)} text="Role permissions saved." />
      <ErrorNote text={queryError(one(query.error))} />
      {editable ? (
        <form className="fields" action={saveRole}>
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset className="check-list">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  <strong>{permission.name}</strong>
                  <br />
                  <span className="muted">
                    {permission.key} — {permission.description}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <>
          <p className="note-ok">Staff can read this role. Only an admin can change it.</p>
          <ul>
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} <span className="muted">({permission.key})</span>
                </li>
              ))}
          </ul>
        </>
      )}
    </>
  );
}
