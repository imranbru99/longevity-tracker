import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <>
      <PageIntro
        kicker="Permissions"
        title="What each key allows."
        lede="users.delete and roles.write are kept off the staff role. Admins pass every check by role name as well as by the keys on the role."
      />
      <table className="ledger">
        <thead>
          <tr>
            <th>Key</th>
            <th>Name</th>
            <th>Roles</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission) => (
            <tr key={permission.id}>
              <td>{permission.key}</td>
              <td>
                {permission.name}
                <br />
                <span className="muted">{permission.description}</span>
              </td>
              <td>{permission.roles.map((row) => row.role.name).join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
