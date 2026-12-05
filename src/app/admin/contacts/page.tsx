import Link from "next/link";
import { PageIntro, SavedNote } from "@/components/bits";
import { formatDayTime, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageIntro kicker="Messages" title="Contact form inbox." />
      <SavedNote flag={one(query.saved)} text="Message removed." />
      <table className="ledger">
        <thead>
          <tr>
            <th>When</th>
            <th>From</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td>{formatDayTime(message.createdAt)}</td>
              <td>{message.name}</td>
              <td>
                <Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {messages.length === 0 ? <p>No messages yet.</p> : null}
    </>
  );
}
