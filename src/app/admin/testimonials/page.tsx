import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageIntro kicker="Quotes" title="Lines on the front stone." />
      <SavedNote flag={one(query.saved)} text="Quotes updated." />
      <ErrorNote text={queryError(one(query.error))} />
      <div className="stack">
        {quotes.map((quote) => (
          <form className="panel fields" key={quote.id} action={saveTestimonial}>
            <input type="hidden" name="id" value={quote.id} />
            <div className="inline-fields">
              <label>
                Name
                <input name="name" defaultValue={quote.name} />
              </label>
              <label>
                Role
                <input name="role" defaultValue={quote.role} />
              </label>
            </div>
            <label>
              Quote
              <textarea name="quote" defaultValue={quote.quote} />
            </label>
            <label>
              Sort
              <input name="sortOrder" type="number" defaultValue={quote.sortOrder} />
            </label>
            <label>
              <span style={{ display: "flex", gap: "0.4rem" }}>
                <input type="checkbox" name="published" defaultChecked={quote.published} /> Published
              </span>
            </label>
            <div className="row-actions">
              <button className="btn" type="submit">
                Save
              </button>
            </div>
          </form>
        ))}
        {quotes.map((quote) => (
          <form key={`del-${quote.id}`} action={deleteTestimonial}>
            <input type="hidden" name="id" value={quote.id} />
            <button className="btn btn-ghost" type="submit">
              Remove {quote.name}
            </button>
          </form>
        ))}
      </div>
      <form className="panel fields" action={saveTestimonial} style={{ marginTop: "1rem" }}>
        <h2>New quote</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" />
        </label>
        <label>
          Quote
          <textarea name="quote" required />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={quotes.length + 1} />
        </label>
        <label>
          <span style={{ display: "flex", gap: "0.4rem" }}>
            <input type="checkbox" name="published" defaultChecked /> Published
          </span>
        </label>
        <button className="btn" type="submit">
          Add quote
        </button>
      </form>
    </>
  );
}
