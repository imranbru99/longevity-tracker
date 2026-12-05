import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <>
      <PageIntro kicker="Media" title="Marks kept for the desk." lede="Paths point at files under public/. The register is the list the workshop edits." />
      <SavedNote flag={one(query.saved)} text="Media register updated." />
      <ErrorNote text={queryError(one(query.error))} />
      <div className="card-grid">
        {assets.map((asset) => (
          <article className="card" key={asset.id}>
            <p>
              <a href={asset.path}>{asset.path}</a>
            </p>
            <form className="fields" action={saveMedia}>
              <input type="hidden" name="id" value={asset.id} />
              <label>
                Name
                <input name="name" defaultValue={asset.name} />
              </label>
              <label>
                Path
                <input name="path" defaultValue={asset.path} />
              </label>
              <label>
                MIME
                <input name="mime" defaultValue={asset.mime} />
              </label>
              <label>
                Note
                <textarea name="note" defaultValue={asset.note} />
              </label>
              <button className="btn" type="submit">
                Save
              </button>
            </form>
            <form action={deleteMedia}>
              <input type="hidden" name="id" value={asset.id} />
              <button className="btn btn-ghost" type="submit">
                Remove
              </button>
            </form>
          </article>
        ))}
      </div>
      <form className="panel fields" action={saveMedia} style={{ marginTop: "1rem" }}>
        <h2>Add a mark</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" required placeholder="/marks/stone.svg" />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <input name="note" />
        </label>
        <button className="btn" type="submit">
          Add
        </button>
      </form>
    </>
  );
}
