"use client";
import { useState } from "react";
import ThemeProvider, { useTheme, type NightOverride } from "@/components/ThemeProvider";
import TabBar, { type TabKey } from "@/components/TabBar";
import TodayScreen from "@/components/TodayScreen";
import { TODAY_PROGRAMMES, todayProgrammeOf } from "@/lib/today/content";
import type { DayPart } from "@/lib/time";
import type { ProgramKey, TodayState } from "@/lib/today/types";

const STATES: { key: TodayState; label: string }[] = [
  { key: "before-day1", label: "Before day 1" },
  { key: "ask-open", label: "Ask open" },
  { key: "logged-not-drawn", label: "Logged, not drawn" },
  { key: "drawn", label: "Done for the day" },
  { key: "moved-ask-open", label: "Moved, ask still open" },
  { key: "safety", label: "After a safety check" },
  { key: "off", label: "A day off" },
  { key: "after-84", label: "After day 84" },
];

const GOOD_DAYS: Record<TodayState, number> = {
  "before-day1": 0,
  "ask-open": 17,
  "logged-not-drawn": 17,
  drawn: 18,
  "moved-ask-open": 19,
  safety: 19,
  off: 15,
  "after-84": 70,
};

export default function Page() {
  return (
    <ThemeProvider>
      <Harness />
    </ThemeProvider>
  );
}

function Harness() {
  const { nightOverride, setNightOverride, part, partOverride, setPartOverride } = useTheme();
  const [programKey, setProgramKey] = useState<ProgramKey>("dia");
  const [state, setState] = useState<TodayState>("ask-open");
  const [safetyLate, setSafetyLate] = useState(false);
  const [tab, setTab] = useState<TabKey>("today");

  const programme = todayProgrammeOf(programKey);

  return (
    <main style={{ minHeight: "100dvh", padding: "20px 20px 60px", display: "flex", flexDirection: "column", gap: 20 }}>
      <header style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <p className="ty-small" style={{ color: "var(--mut)" }}>
          Swastya member app &middot; FE-08
        </p>
        <h1 className="ty-h1">Today: one ask</h1>
        <p className="ty-body" style={{ color: "var(--mut)", maxWidth: 560 }}>
          Which state it&rsquo;s in comes from FE-04 in the real app; this harness stands in for that
          routing so every state and programme can be checked.
        </p>
      </header>

      <Controls title="State">
        {STATES.map((s) => (
          <SegButton key={s.key} active={state === s.key} onClick={() => setState(s.key)}>
            {s.label}
          </SegButton>
        ))}
      </Controls>

      <Controls title="Programme (sample data)">
        {Object.values(TODAY_PROGRAMMES).map((p) => (
          <SegButton key={p.key} active={programKey === p.key} onClick={() => setProgramKey(p.key)}>
            {p.name}
          </SegButton>
        ))}
      </Controls>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <Controls title="Look">
          {(["auto", "day", "night"] as NightOverride[]).map((v) => (
            <SegButton key={v} active={nightOverride === v} onClick={() => setNightOverride(v)}>
              {v}
            </SegButton>
          ))}
        </Controls>
        <Controls title="Time of day">
          {(["auto", "dawn", "day", "dusk"] as (DayPart | "auto")[]).map((v) => (
            <SegButton key={v} active={partOverride === v} onClick={() => setPartOverride(v)}>
              {v}
            </SegButton>
          ))}
        </Controls>
        {state === "safety" && (
          <Controls title="Safety timing">
            <SegButton active={!safetyLate} onClick={() => setSafetyLate(false)}>
              Today
            </SegButton>
            <SegButton active={safetyLate} onClick={() => setSafetyLate(true)}>
              It&rsquo;s late
            </SegButton>
          </Controls>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          style={{
            width: 360,
            minHeight: 760,
            background: "var(--paper)",
            color: "var(--ink)",
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 0 0 1px var(--rule), 0 20px 50px rgba(0,0,0,.18)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <TodayScreen
            state={state}
            programme={programme}
            part={partOverride === "auto" ? part : partOverride}
            week={4}
            dayLabel="Tuesday"
            dateLabel="9 Feb"
            goodDays={GOOD_DAYS[state]}
            safetyLate={safetyLate}
          />
          <TabBar current={tab} onChange={setTab} />
        </div>
      </div>
    </main>
  );
}

function Controls({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="ty-small" style={{ color: "var(--mut)", marginBottom: 6 }}>
        {title}
      </legend>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{children}</div>
    </fieldset>
  );
}

function SegButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: "7px 14px",
        borderRadius: 999,
        background: active ? "var(--teal)" : "var(--wash)",
        color: active ? "var(--onteal)" : "var(--ink)",
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}
