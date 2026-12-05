"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#f4f1eb", color: "#24211c", padding: "2rem" }}>
        <h1>Yearmark needs a moment</h1>
        <p>The page failed before the stone desk could render. This is not a lifestyle score.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
