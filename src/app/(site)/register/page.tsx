import Link from "next/link";
import { Disclaimer, PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Register"
        title="Open a member sheet."
        lede="A new account is a member. You can record your own lifestyle scores. An admin can later move someone to staff."
      />
      <Disclaimer />
      <div className="split">
        <RegisterForm />
        <aside className="panel">
          <h2>Already cut a mark?</h2>
          <p>
            <Link className="text-link" href="/login">
              Sign in
            </Link>{" "}
            instead. The password needs 8 to 72 characters.
          </p>
        </aside>
      </div>
    </div>
  );
}
