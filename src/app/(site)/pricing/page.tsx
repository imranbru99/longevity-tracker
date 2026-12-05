import { Disclaimer, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Pricing"
        title="Tiers describe the desk, not a checkout."
        lede="This install does not take payment. The cards say what a field sheet, a shared desk, and a full quarry workshop are for."
      />
      <Disclaimer />
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className="card" key={plan.id} style={plan.highlighted ? { borderTop: "6px solid var(--olive)" } : undefined}>
            <h2>{plan.name}</h2>
            <p>
              <strong>{plan.price}</strong> <span className="muted">{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => (
                  <li key={line}>{line}</li>
                ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
