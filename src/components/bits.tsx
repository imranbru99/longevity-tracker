import Link from "next/link";
import { DISCLAIMER } from "@/lib/types";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" style={light ? { color: "inherit" } : undefined}>
      <svg width="28" height="36" viewBox="0 0 28 36" aria-hidden="true">
        <rect x="6" y="2" width="16" height="32" fill={light ? "#f4f1eb" : "#3c3833"} />
        <rect x="9" y="8" width="10" height="3" fill="#4f5d32" />
        <rect x="9" y="16" width="10" height="3" fill="#8a8175" />
        <rect x="9" y="24" width="10" height="3" fill="#4f5d32" />
      </svg>
      <strong>
        Year<em>mark</em>
      </strong>
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Disclaimer() {
  return (
    <aside className="disclaimer">
      <strong>Worksheet, not a medical fact.</strong>
      <p>{DISCLAIMER} If you want clinical advice, speak with a clinician. Yearmark only adds the rows you typed.</p>
    </aside>
  );
}

export function SavedNote({ flag, text }: { flag?: string; text: string }) {
  if (!flag) return null;
  return (
    <p className="note-ok" role="status">
      {text}
    </p>
  );
}

export function ErrorNote({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="note-bad" role="alert">
      {text}
    </p>
  );
}

export function Empty({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && action ? (
        <Link className="btn" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
