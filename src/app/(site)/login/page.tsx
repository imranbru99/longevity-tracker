import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/dates";
import { safeNext } from "@/lib/validators";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = safeNext(one(query.next));
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="Sign in" title="Back to your sheet." lede="Use the email and password for this Yearmark install." />
      <div className="split">
        <LoginForm next={next} />
        <aside className="panel">
          <h2>Seeded accounts</h2>
          <p>Admin: admin@yearmark.test / Admin12345!</p>
          <p>Staff: staff@yearmark.test / Staff12345!</p>
          <p>Member: user@yearmark.test / User12345!</p>
          <p className="muted">Staff can run jobs and edit sheets. Staff cannot edit roles or delete people.</p>
        </aside>
      </div>
    </div>
  );
}
