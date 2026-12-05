import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "Features" };

const FEATURES = [
  {
    title: "Four-line sheet",
    body: "Sleep hours, exercise days, smoking yes or no, and alcohol days. Each field has a range the server checks.",
  },
  {
    title: "Published point table",
    body: "Every row is 0, 1, or 2. 7 or more sleep hours = 2 points. The method page and the signed-in table show the same rules.",
  },
  {
    title: "Lifestyle score",
    body: "The total is the sum, out of 8. A mark name sits beside it so a week can be glanced at. The mark is not an age.",
  },
  {
    title: "SCORE_LIFE jobs",
    body: "A job re-adds the table, writes the same points, and can notify the person. The scoreEnabled flag turns that job on or off.",
  },
  {
    title: "CSV",
    body: "Download your sheets, or, with permission, every sheet on the install. The file includes each line’s points.",
  },
  {
    title: "Roles",
    body: "Admin, staff, and member. Deleting accounts and editing role permissions are admin-only.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Features"
        title="What the desk actually does."
        lede="Yearmark is a worksheet with a queue, a journal, and a workshop. It is not a clinic and not a wearable."
      />
      <Disclaimer />
      <div className="card-grid">
        {FEATURES.map((feature) => (
          <article className="card" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
