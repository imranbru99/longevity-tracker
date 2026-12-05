import Link from "next/link";
import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { formatDayTime, one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { can } from "@/lib/permissions";
import { enqueueScore, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  const actor = await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, entries] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.scoreEntry.findMany({
      orderBy: { recordedOn: "desc" },
      take: 30,
      include: { user: { select: { name: true } } },
    }),
  ]);
  const saved =
    one(query.saved) === "queued"
      ? "That sheet is already waiting in the queue."
      : one(query.processed)
        ? `Processed ${one(query.processed)}, completed ${one(query.completed)}, failed ${one(query.failed)}.`
        : one(query.saved)
          ? "Job queued."
          : "";
  return (
    <>
      <PageIntro
        kicker="Jobs"
        title="SCORE_LIFE queue."
        lede="Each job re-adds the point table for one sheet when scoreEnabled is true. A bad payload fails and stays on this list."
      />
      <SavedNote flag={saved ? "1" : ""} text={saved} />
      <ErrorNote text={queryError(one(query.error))} />
      {can(actor, "jobs.process") ? (
        <div className="split">
          <form className="panel fields" action={enqueueScore}>
            <h2>Queue a sheet</h2>
            <label>
              Sheet
              <select name="entryId" required>
                <option value="">Choose</option>
                {entries.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.user.name} · {entry.recordedOn.toLocaleDateString("en-GB")} · {entry.points}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn" type="submit">
              Enqueue SCORE_LIFE
            </button>
          </form>
          <form className="panel" action={processJobs}>
            <h2>Run due jobs</h2>
            <p>Pending jobs whose run time has passed are locked, scored, and marked completed or failed.</p>
            <button className="btn btn-stone" type="submit">
              Process queue
            </button>
          </form>
        </div>
      ) : null}
      <table className="ledger" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>When</th>
            <th>Type</th>
            <th>Status</th>
            <th>By</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>
                <Link href={`/admin/jobs/${job.id}`}>{formatDayTime(job.createdAt)}</Link>
              </td>
              <td>{job.type}</td>
              <td>{job.status}</td>
              <td>{job.createdBy?.name || "—"}</td>
              <td>{job.result || job.lastError || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
