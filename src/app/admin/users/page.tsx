import Link from "next/link";
import { PageIntro, SavedNote } from "@/components/bits";
import { formatDay, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "People" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const actor = await requirePermission("users.read");
  const query = await searchParams;
  const users = await prisma.user.findMany({
    orderBy: { name: "asc" },
    include: { role: true, _count: { select: { scores: true } } },
  });
  return (
    <>
      <PageIntro kicker="People" title="Accounts on this install." lede="Staff can edit accounts except admins. Only an admin can delete a person." />
      <SavedNote flag={one(query.saved)} text="The directory was updated." />
      {can(actor, "users.write") ? (
        <p>
          <Link className="btn" href="/admin/users/new">
            New account
          </Link>
        </p>
      ) : null}
      <table className="ledger">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Sheets</th>
            <th>Since</th>
            <th>Active</th>
          </tr>
        </thead>
        <tbody>
          {users.map((person) => (
            <tr key={person.id}>
              <td>
                <Link href={`/admin/users/${person.id}`}>{person.name}</Link>
              </td>
              <td>{person.email}</td>
              <td>{person.role.name}</td>
              <td>{person._count.scores}</td>
              <td>{formatDay(person.createdAt)}</td>
              <td>{person.active ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
