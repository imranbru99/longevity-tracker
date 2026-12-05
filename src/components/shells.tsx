import Link from "next/link";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import { can, isDeskRole } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const PUBLIC = [
  { href: "/method", label: "Point table" },
  { href: "/worksheet", label: "Worksheet" },
  { href: "/bands", label: "Marks" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

function current(path: string, href: string) {
  if (href === "/dashboard" || href === "/admin") return path === href ? "page" : undefined;
  if (href === "/scores") {
    if (path === "/scores/new") return undefined;
    if (path === "/scores" || path.startsWith("/scores/")) return "page";
    return undefined;
  }
  if (href === "/scores/new") return path === "/scores/new" ? "page" : undefined;
  if (href === "/admin/scores") {
    if (path === "/admin/scores/new") return undefined;
    if (path === href || path.startsWith(`${href}/`)) return "page";
    return undefined;
  }
  if (path === href || path.startsWith(`${href}/`)) return "page";
  return undefined;
}

export function SiteHeader({ user, companyName }: { user: SessionUser | null; companyName: string }) {
  return (
    <header className="stone-bar">
      <div className="stone-bar-inner">
        <Logo />
        <span className="sr-only">{companyName}</span>
        <nav className="public-nav" aria-label="Public">
          {PUBLIC.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <>
              <Link className="btn" href="/dashboard">
                Open desk
              </Link>
              <form action={logout}>
                <button className="btn btn-ghost" type="submit">
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link className="btn btn-ghost" href="/login">
                Sign in
              </Link>
              <Link className="btn" href="/register">
                Open a sheet
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <strong>Yearmark</strong>
          <p className="muted">A lifestyle score worksheet. Not a biological age.</p>
          <p>
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </p>
        </div>
        <nav aria-label="Footer" className="public-nav">
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <Link href="/server-error">If a page fails</Link>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  { href: "/dashboard", label: "Worksheet" },
  { href: "/scores", label: "Scores" },
  { href: "/scores/new", label: "New sheet" },
  { href: "/table", label: "Point table" },
  { href: "/marks", label: "Marks" },
  { href: "/calendar", label: "Calendar" },
  { href: "/notifications", label: "Notices" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
  { href: "/export", label: "CSV" },
  { href: "/guide", label: "Guide" },
];

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <div className="desk">
      <aside className="spine">
        <Logo light />
        <p className="muted" style={{ color: "inherit" }}>
          {user.name}
          <br />
          {user.role}
        </p>
        <nav aria-label="Desk">
          {DESK.map((item) => (
            <Link key={item.href} className="nav-link" href={item.href} aria-current={current(path, item.href)}>
              {item.label}
            </Link>
          ))}
          {isDeskRole(user.role) ? (
            <Link className="nav-link" href="/admin">
              Workshop
            </Link>
          ) : null}
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div className="sheet">
        <div className="sheet-pad">{children}</div>
      </div>
    </div>
  );
}

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const links = [
    { href: "/admin", label: "Overview", show: true },
    { href: "/admin/scores", label: "Scores", show: can(user, "scores.read.all") },
    { href: "/admin/ledger", label: "Ledger", show: can(user, "scores.read.all") },
    { href: "/admin/users", label: "People", show: can(user, "users.read") },
    { href: "/admin/roles", label: "Roles", show: true },
    { href: "/admin/permissions", label: "Permissions", show: true },
    { href: "/admin/jobs", label: "Jobs", show: can(user, "jobs.read") },
    { href: "/admin/audit", label: "Audit", show: can(user, "audit.read") },
    { href: "/admin/settings", label: "Settings", show: can(user, "settings.write") },
    { href: "/admin/blog", label: "Journal", show: can(user, "blog.write") },
    { href: "/admin/notifications", label: "Notices", show: can(user, "notifications.read") },
    { href: "/admin/contacts", label: "Messages", show: can(user, "messages.read") },
    { href: "/admin/testimonials", label: "Quotes", show: can(user, "content.write") },
    { href: "/admin/pricing", label: "Pricing", show: can(user, "content.write") },
    { href: "/admin/media", label: "Media", show: can(user, "content.write") },
  ];
  return (
    <div className="workshop">
      <aside className="rail">
        <Logo />
        <p className="muted">
          {user.name}
          <br />
          {user.role}
        </p>
        <nav aria-label="Workshop">
          {links
            .filter((item) => item.show)
            .map((item) => (
              <Link key={item.href} className="nav-link" href={item.href} aria-current={current(path, item.href)}>
                {item.label}
              </Link>
            ))}
          <Link className="nav-link" href="/dashboard">
            Your desk
          </Link>
          <Link className="nav-link" href="/">
            Public site
          </Link>
        </nav>
      </aside>
      <div>
        <div className="olive-band">
          <strong>Workshop</strong>
          <span>Staff cannot edit roles or delete accounts.</span>
          <ThemeToggle />
        </div>
        <div className="sheet-pad">{children}</div>
      </div>
    </div>
  );
}
