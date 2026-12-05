import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { users: true, permissions: true } } },
  });
  return (
    <>
      <PageIntro
        kicker="Roles"
        title="Admin, staff, and member."
        lede="Anyone on the workshop can read this list. Only an admin can change the permissions on a role."
      />
      <table className="ledger">
        <thead>
          <tr>
            <th>Role</th>
            <th>People</th>
            <th>Permissions</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>
                <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
              </td>
              <td>{role._count.users}</td>
              <td>{role._count.permissions}</td>
              <td>{role.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
