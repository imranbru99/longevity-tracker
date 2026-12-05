import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "If a page fails" };

export default function ServerErrorInfoPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="If a page fails"
        title="A failed view is not a score."
        lede="When a screen cannot render, Yearmark shows a recovery page with a reference when one exists. That page is not a lifestyle score and not a health warning."
      />
      <p>
        Use “Try again” on that screen. If it keeps failing, note the reference and send it from the contact form. Your
        saved sheets stay in the database unless you delete them.
      </p>
      <p>
        <Link className="text-link" href="/">
          Return to the front stone
        </Link>
      </p>
    </div>
  );
}
