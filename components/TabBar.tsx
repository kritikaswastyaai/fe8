"use client";
// Tab bar: Today, Plan, Progress and the coach's own name.
// SVG paths, sizing and layout copied exactly from the design canvas (TabBar.dc.html),
// matching reference-app/components/TabBar.tsx (kept read-only, so this is a standalone copy).

export type TabKey = "today" | "plan" | "progress" | "care";

const TABS: { key: TabKey; label: string; d: string }[] = [
  {
    key: "today",
    label: "Today",
    d: "M14 5v3M14 20v3M5 14h3M20 14h3M7.6 7.6l2.1 2.1M18.3 18.3l2.1 2.1M7.6 20.4l2.1-2.1M18.3 9.7l2.1-2.1M14 10.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7",
  },
  {
    key: "plan",
    label: "Plan",
    d: "M14 5a9 9 0 1 1 0 18 9 9 0 0 1 0-18M14 9.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9",
  },
  {
    key: "progress",
    label: "Progress",
    d: "M14 4.5 19 9.5 14 14.5 9 9.5zM9 9.5l5 5-5 5-5-5zM19 9.5l5 5-5 5-5-5zM14 14.5l5 5-5 5-5-5z",
  },
  {
    key: "care",
    label: "Kavya",
    d: "M5 13.2C5 8.7 9 5.5 14 5.5s9 3.2 9 7.7-4 7.7-9 7.7c-1 0-2-.1-2.9-.4L6.5 23l1-4C5.9 17.6 5 15.5 5 13.2",
  },
];

export default function TabBar({ current, onChange }: { current: TabKey; onChange: (key: TabKey) => void }) {
  return (
    <nav
      aria-label="Main"
      style={{
        width: "100%",
        height: 82,
        background: "var(--paper)",
        color: "var(--mut)",
        borderTop: "1px solid var(--rule)",
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        padding: "6px 10px 18px",
      }}
    >
      {TABS.map((t) => {
        const active = current === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            aria-current={active ? "page" : undefined}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
              minHeight: 56,
              borderRadius: 18,
              fontSize: 14,
              lineHeight: 1,
              color: active ? "var(--ink)" : "var(--mut)",
              fontWeight: active ? 700 : 500,
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              stroke="currentColor"
              strokeWidth={active ? 2.4 : 1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={t.d} />
            </svg>
            <span>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
