import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Not allowed" };

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <PageIntro
        kicker="Not allowed"
        title="This stone is closed to your role."
        lede="Members keep their own sheets. Editing role permissions and deleting accounts stay with admins. Staff can work the rest of the desk."
      />
      <Link className="btn" href="/dashboard">
        Back to your worksheet
      </Link>
    </main>
  );
}
