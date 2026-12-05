import { notFound } from "next/navigation";
import { PageIntro, SavedNote } from "@/components/bits";
import { formatDayTime, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <PageIntro kicker={job.type} title={job.status} lede={formatDayTime(job.createdAt)} />
      <SavedNote flag={one(query.saved)} text="The job is on the queue." />
      <dl className="panel">
        <dt>Attempts</dt>
        <dd>{job.attempts}</dd>
        <dt>Run at</dt>
        <dd>{formatDayTime(job.runAt)}</dd>
        <dt>Created by</dt>
        <dd>{job.createdBy?.email || "—"}</dd>
        <dt>Payload</dt>
        <dd>
          <code>{job.payload}</code>
        </dd>
        <dt>Result</dt>
        <dd>{job.result || "—"}</dd>
        <dt>Last error</dt>
        <dd>{job.lastError || "—"}</dd>
      </dl>
    </>
  );
}
