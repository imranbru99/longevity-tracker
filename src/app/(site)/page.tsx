import Link from "next/link";
import { Disclaimer } from "@/components/bits";
import { prisma } from "@/lib/db";
import { MAX_POINTS } from "@/lib/score";

export default async function HomePage() {
  const [quotes, posts, plans] = await Promise.all([
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 2 }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">Frome desk · stone and olive</p>
          <h1>A mark for the year, added in the open.</h1>
          <p className="lede">
            Yearmark is a worksheet. You type sleep hours, exercise days, whether you smoke, and alcohol days. The desk
            adds a lifestyle score from a table you can read. 7 or more sleep hours = 2 points. The highest total is{" "}
            {MAX_POINTS}.
          </p>
          <div className="row-actions">
            <Link className="btn" href="/register">
              Open a sheet
            </Link>
            <Link className="btn btn-ghost" href="/method">
              Read the point table
            </Link>
          </div>
          <Disclaimer />
        </div>
        <div className="stamp" aria-hidden="true">
          <div>
            <span>Lifestyle</span>
            <b>score</b>
            <span>not an age</span>
          </div>
        </div>
      </section>

      <section className="slab-grid" aria-label="Four lines">
        <article className="slab">
          <h2>Sleep</h2>
          <p>Hours in a typical night. 7 or more scores 2. 6 to under 7 scores 1. Under 6 scores 0.</p>
        </article>
        <article className="slab">
          <h2>Exercise</h2>
          <p>Days you exercised this week, from 0 to 7. Four or more days scores 2.</p>
        </article>
        <article className="slab">
          <h2>Smoking</h2>
          <p>Yes or no for this sheet. No scores 2. Yes scores 0. The line is a checkbox, not a lecture.</p>
        </article>
        <article className="slab">
          <h2>Alcohol</h2>
          <p>Days with alcohol this week. Zero or one scores 2. Two or three scores 1. Four or more scores 0.</p>
        </article>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <p className="kicker">Why the total stays plain</p>
        <h2>The same arithmetic on paper and on the desk.</h2>
        <div className="card-grid">
          <article className="card">
            <h3>No hidden model</h3>
            <p>There is no coefficient you cannot see. Each line is 0, 1, or 2, then the four numbers are added.</p>
          </article>
          <article className="card">
            <h3>A job that confirms</h3>
            <p>
              Saving a sheet stores the total at once. A SCORE_LIFE job re-adds the same table when the scoreEnabled flag
              is on, and can leave a notice.
            </p>
          </article>
          <article className="card">
            <h3>Roles with a hard edge</h3>
            <p>Staff can run the desk. Staff cannot edit role permissions or delete accounts. Those stay with an admin.</p>
          </article>
        </div>
      </section>

      {plans.length ? (
        <section style={{ marginTop: "2rem" }}>
          <p className="kicker">Tiers</p>
          <h2>What each desk is for.</h2>
          <div className="plan-grid">
            {plans.map((plan) => (
              <article className="card" key={plan.id}>
                <h3>{plan.name}</h3>
                <p>
                  <strong>{plan.price}</strong> {plan.period}
                </p>
                <p>{plan.description}</p>
              </article>
            ))}
          </div>
          <p>
            <Link className="text-link" href="/pricing">
              See the full tiers
            </Link>
          </p>
        </section>
      ) : null}

      {quotes.length ? (
        <section style={{ marginTop: "2rem" }}>
          <p className="kicker">From the desk</p>
          <div className="card-grid">
            {quotes.map((quote) => (
              <blockquote className="card" key={quote.id}>
                <p className="quote">“{quote.quote}”</p>
                <p>
                  {quote.name}
                  <br />
                  <span className="muted">{quote.role}</span>
                </p>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}

      {posts.length ? (
        <section style={{ marginTop: "2rem" }}>
          <p className="kicker">Journal</p>
          <div className="card-grid">
            {posts.map((post) => (
              <article className="card" key={post.id}>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
