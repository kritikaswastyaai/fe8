import Link from "next/link";

// A placeholder for a screen another ticket owns (Plan, Progress, Coach chat, a log). FE-08 only
// needs these to be real tap targets, not built out — the screens themselves are FE-09, FE-29,
// FE-31 and friends.
export default function StubScreen({ title, ticket }: { title: string; ticket: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100dvh", padding: "24px 22px", gap: 14 }}>
      <p className="ty-small" style={{ color: "var(--mut)" }}>
        {ticket} &middot; not built yet
      </p>
      <h1 className="ty-h1">{title}</h1>
      <p className="ty-body" style={{ color: "var(--mut)" }}>
        This is a stand-in so Today&rsquo;s tap targets go somewhere real. The actual screen belongs to {ticket}.
      </p>
      <Link href="/" className="btn-text" style={{ marginTop: 8 }}>
        Back to Today
      </Link>
    </div>
  );
}
