import { ErrorNote, PageIntro, SavedNote } from "@/components/bits";
import { one } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queryError } from "@/lib/messages";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing admin" };

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageIntro kicker="Pricing" title="Tiers shown publicly." lede="These cards do not charge anyone. They describe the desk." />
      <SavedNote flag={one(query.saved)} text="Pricing updated." />
      <ErrorNote text={queryError(one(query.error))} />
      <div className="stack">
        {plans.map((plan) => (
          <form className="panel fields" action={savePlan} key={plan.id}>
            <input type="hidden" name="id" value={plan.id} />
            <div className="inline-fields">
              <label>
                Name
                <input name="name" defaultValue={plan.name} />
              </label>
              <label>
                Price
                <input name="price" defaultValue={plan.price} />
              </label>
            </div>
            <label>
              Period
              <input name="period" defaultValue={plan.period} />
            </label>
            <label>
              Description
              <textarea name="description" defaultValue={plan.description} />
            </label>
            <label>
              Features, one per line
              <textarea name="features" defaultValue={plan.features} />
            </label>
            <label>
              Sort
              <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
            </label>
            <label>
              <span style={{ display: "flex", gap: "0.4rem" }}>
                <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} /> Highlight
              </span>
            </label>
            <button className="btn" type="submit">
              Save {plan.name}
            </button>
          </form>
        ))}
        {plans.map((plan) => (
          <form key={`del-${plan.id}`} action={deletePlan}>
            <input type="hidden" name="id" value={plan.id} />
            <button className="btn btn-ghost" type="submit">
              Remove {plan.name}
            </button>
          </form>
        ))}
      </div>
      <form className="panel fields" action={savePlan} style={{ marginTop: "1rem" }}>
        <h2>New tier</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" required />
        </label>
        <label>
          Period
          <input name="period" defaultValue="per month" />
        </label>
        <label>
          Description
          <textarea name="description" />
        </label>
        <label>
          Features
          <textarea name="features" />
        </label>
        <button className="btn" type="submit">
          Add tier
        </button>
      </form>
    </>
  );
}
