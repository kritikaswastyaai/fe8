"use client";
import Link from "next/link";
import PatternSVG from "./PatternSVG";
import MemberAvatar from "./MemberAvatar";
import { dish } from "@/lib/today/dishes";
import type { DayPart, TodayProgramme, TodayState } from "@/lib/today/types";

export interface TodayScreenProps {
  state: TodayState;
  programme: TodayProgramme;
  part: DayPart;
  week: number;
  dayLabel: string;
  dateLabel: string;
  goodDays: number;
  safetyLate?: boolean;
}

const DOCTOR = "Dr. Rao";

export default function TodayScreen({ state, programme: p, part, week, dayLabel, dateLabel, goodDays, safetyLate }: TodayScreenProps) {
  const kavya = dish("kavya");
  const askDish = dish(p.dish);

  const showMainValue = state !== "before-day1" && state !== "logged-not-drawn" && state !== "after-84";
  const showAvatarRow = state !== "after-84";
  const ringFraction = (() => {
    switch (state) {
      case "before-day1":
        return 0;
      case "ask-open":
        return 0.15;
      case "logged-not-drawn":
        return 0.55;
      case "moved-ask-open":
        return 0.4;
      case "drawn":
      case "safety":
        return 1;
      default:
        return 0.5;
    }
  })();

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }} className="screen-in">
      <div className={part} style={{ position: "relative", background: "var(--stage)", color: "var(--on)", padding: "26px 22px 42px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <MemberAvatar initial={p.who[0]} />
        </div>
        <Link
          href="/progress"
          aria-label="See your progress"
          style={{ position: "absolute", left: "50%", top: 44, transform: "translateX(-50%)", opacity: 0.92 }}
        >
          <PatternSVG upto={state === "after-84" ? 84 : state === "before-day1" ? 0 : goodDays} motif={p.motif} size={176} />
        </Link>

        {state === "before-day1" ? (
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            <div>
              <p style={{ fontSize: 22, lineHeight: 1, fontWeight: 650 }}>{dayLabel}</p>
              <p style={{ marginTop: 5, fontSize: 14 }}>24 November</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 22, lineHeight: 1, fontWeight: 650 }}>Day 1</p>
              <p style={{ marginTop: 5, fontSize: 14 }}>after your plan call</p>
            </div>
          </div>
        ) : state === "after-84" ? (
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            <p style={{ fontSize: 22, lineHeight: 1, fontWeight: 650 }}>12 weeks</p>
            <p style={{ fontSize: 14, textAlign: "right" }}>30 Nov to 21 Feb</p>
          </div>
        ) : (
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            <div>
              <p style={{ fontSize: 22, lineHeight: 1, fontWeight: 650 }}>Week {week}</p>
              <p style={{ marginTop: 5, fontSize: 14 }}>{dayLabel}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 22, lineHeight: 1, fontWeight: 650 }}>{dateLabel}</p>
              <p style={{ marginTop: 5, fontSize: 14 }}>Your retest</p>
            </div>
          </div>
        )}

        {showAvatarRow && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 96 }}>
            <Link href="/progress/number" style={{ minHeight: 52 }} aria-label={`${p.mainLabel}${showMainValue ? `, ${p.mainValue} ${p.mainUnit}` : ""}`}>
              <p style={{ fontSize: 14, lineHeight: 1.2 }}>{p.mainLabel}</p>
              {showMainValue ? (
                <p style={{ fontSize: 32, lineHeight: 1, fontWeight: 650, marginTop: 4 }}>
                  {p.mainValue}
                  <span style={{ fontSize: 14, fontWeight: 500 }}> {p.mainUnit}</span>
                </p>
              ) : (
                <p style={{ fontSize: 15, marginTop: 8 }}>{state === "before-day1" ? "In week 1" : "\u2014"}</p>
              )}
            </Link>
            <Link
              href="/coach"
              aria-label={state === "before-day1" ? "Kavya" : `Open ${kavya.name}`}
              style={{ position: "relative", width: 58, height: 58 }}
            >
              {state !== "before-day1" && (
                <svg viewBox="0 0 64 64" style={{ position: "absolute", inset: 0 }} width={58} height={58} aria-hidden="true">
                  <circle cx={32} cy={32} r={29.5} fill="none" stroke="var(--on)" strokeOpacity={0.25} strokeWidth={4} />
                  <circle
                    cx={32}
                    cy={32}
                    r={29.5}
                    fill="none"
                    stroke="var(--sun)"
                    strokeWidth={4}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${ringFraction * 100} 100`}
                    transform="rotate(-90 32 32)"
                  />
                </svg>
              )}
              <div
                style={{
                  position: "absolute",
                  left: 6,
                  top: 6,
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  background: state === "before-day1" ? "transparent" : kavya.tint,
                  border: state === "before-day1" ? "2px dashed var(--on)" : undefined,
                  color: kavya.ink,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 21,
                  opacity: state === "before-day1" ? 0.6 : 1,
                }}
              >
                {state !== "before-day1" && kavya.glyph}
              </div>
            </Link>
          </div>
        )}
      </div>

      <div
        style={{
          flex: 1,
          background: "var(--paper)",
          color: "var(--ink)",
          borderRadius: "28px 28px 0 0",
          marginTop: -20,
          position: "relative",
          padding: "24px 22px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
        className="sheet-in"
      >
        <Body state={state} programme={p} goodDays={goodDays} askDish={askDish} kavya={kavya} safetyLate={safetyLate} />
      </div>
    </div>
  );
}

function Body({
  state,
  programme: p,
  goodDays,
  askDish,
  kavya,
  safetyLate,
}: {
  state: TodayState;
  programme: TodayProgramme;
  goodDays: number;
  askDish: ReturnType<typeof dish>;
  kavya: ReturnType<typeof dish>;
  safetyLate?: boolean;
}) {
  if (state === "before-day1") {
    return (
      <>
        <Link href="/coach" className="card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--sunink)" }}>Kavya calls you</p>
            <h1 style={{ marginTop: 5, fontSize: 22, lineHeight: 1.15, fontWeight: 650 }}>Your plan call is Thursday at 5 pm.</h1>
          </div>
          <div
            aria-hidden="true"
            style={{ width: 64, height: 64, borderRadius: "50%", background: kavya.tint, color: kavya.ink, flex: "none", display: "grid", placeItems: "center", fontSize: 28 }}
          >
            {kavya.glyph}
          </div>
        </Link>
        <Link
          href="/log/photo"
          className="card"
          style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 4 }}
        >
          <span style={{ width: 40, height: 40, borderRadius: "50%", flex: "none", background: "var(--paper)", display: "grid", placeItems: "center", fontSize: 18 }}>
            {"\u{1F4F7}"}
          </span>
          <span>
            <b style={{ display: "block", fontWeight: 650 }}>Send Kavya a photo of your lunch</b>
            <span style={{ display: "block", fontSize: 14, color: "var(--mut)" }}>If you like. It helps with your plan, and isn&rsquo;t counted.</span>
          </span>
        </Link>
      </>
    );
  }

  if (state === "ask-open") {
    return (
      <>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--sunink)" }}>Kavya asks</p>
            <h1 style={{ marginTop: 5, fontSize: 25, lineHeight: 1.12, fontWeight: 650, letterSpacing: "-0.01em" }}>{p.ask}</h1>
          </div>
          <div
            aria-hidden="true"
            style={{ width: 76, height: 76, borderRadius: "50%", background: askDish.tint, color: askDish.ink, flex: "none", display: "grid", placeItems: "center", fontSize: 32 }}
          >
            {askDish.glyph}
          </div>
        </div>
        <p style={{ fontSize: 15, color: "var(--mut)" }}>{p.why}</p>
        <div style={{ flex: 1, minHeight: 8 }} />
        <Link href={`/log/${p.logKind}`} className="btn" style={{ width: "100%" }}>
          {p.btn}
        </Link>
        <Link href="/plan" className="btn-text" style={{ textAlign: "center", margin: "0 auto" }}>
          See the rest of my day
        </Link>
      </>
    );
  }

  if (state === "logged-not-drawn") {
    return (
      <>
        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--teal)" }}>{p.mainValue} is saved</p>
        <h1 style={{ marginTop: 2, fontSize: 25, lineHeight: 1.12, fontWeight: 650 }}>Today&rsquo;s loop is waiting</h1>
        <p style={{ fontSize: 15, color: "var(--mut)" }}>Today counts already. Draw it now, or any time until noon tomorrow.</p>
        <div style={{ flex: 1, minHeight: 8 }} />
        <Link href="/draw" className="btn" style={{ width: "100%" }}>
          Draw it
        </Link>
        <Link href="/plan" className="btn-text" style={{ textAlign: "center", margin: "0 auto" }}>
          See the rest of my day
        </Link>
      </>
    );
  }

  if (state === "drawn") {
    return (
      <>
        <h1 style={{ fontSize: 26, lineHeight: 1.1, fontWeight: 650 }}>That&rsquo;s all for today</h1>
        <p style={{ color: "var(--mut)", fontSize: 15 }}>{goodDays} good days. Nothing else needs you until tomorrow.</p>
        <ReplyRow heading={`Kavya answered at ${p.answeredAt}`} sub="Tap to hear it." photo={kavya} href="/coach" />
        <WeeklyChange text={p.coachChange} />
      </>
    );
  }

  if (state === "moved-ask-open") {
    return (
      <>
        <h1 style={{ fontSize: 26, lineHeight: 1.1, fontWeight: 650 }}>That&rsquo;s all for today</h1>
        <ReplyRow
          heading={p.cadence === "weekly" ? "Kavya looks at your week" : "Kavya has this"}
          sub={p.cadence === "weekly" ? "on Thursday." : "You'll hear by 6 pm."}
          photo={kavya}
          href="/coach"
        />
        <Link
          href={`/log/${p.logKind}`}
          style={{ display: "block", padding: "12px 14px", borderRadius: 18, background: "var(--mint)", color: "var(--mintink)" }}
        >
          <p style={{ fontSize: 13, fontWeight: 600 }}>Still open, if you want it</p>
          <p style={{ fontSize: 15, fontWeight: 650, marginTop: 2 }}>{p.ask}</p>
        </Link>
        <WeeklyChange text={p.coachChange} />
      </>
    );
  }

  if (state === "safety") {
    return (
      <>
        <h1 style={{ fontSize: 26, lineHeight: 1.1, fontWeight: 650 }}>
          {DOCTOR} calls you {safetyLate ? "tomorrow after 4 pm" : "today"}
        </h1>
        <p style={{ color: "var(--mut)", fontSize: 15 }}>Keep your phone near you. Nothing else needs doing.</p>
        <ReplyRow heading="Kavya has this" sub="Kavya is with you on this. Write any time." photo={kavya} href="/coach" />
        <WeeklyChange text={p.coachChange} />
      </>
    );
  }

  if (state === "off") {
    return (
      <>
        <h1 style={{ fontSize: 26, lineHeight: 1.1, fontWeight: 650 }}>Nothing today</h1>
        <p style={{ color: "var(--mut)", fontSize: 15 }}>See you on Thursday.</p>
      </>
    );
  }

  // after-84
  return (
    <>
      <h1 style={{ fontSize: 26, lineHeight: 1.1, fontWeight: 650 }}>{goodDays} good days, and it&rsquo;s yours</h1>
      <Link
        href="/coach"
        style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", borderRadius: 24, background: "var(--sunwash)", color: "var(--ink)" }}
      >
        <span style={{ width: 44, height: 44, borderRadius: "50%", flex: "none", background: kavya.tint, color: kavya.ink, display: "grid", placeItems: "center", fontSize: 20 }}>
          {kavya.glyph}
        </span>
        <span style={{ flex: 1 }}>
          <b style={{ display: "block", fontWeight: 650 }}>You carry on, a little lighter</b>
          <span style={{ display: "block", fontSize: 14 }}>Kavya sets it up on Thursday.</span>
        </span>
      </Link>
    </>
  );
}

function ReplyRow({
  heading,
  sub,
  photo,
  href,
}: {
  heading: string;
  sub: string;
  photo: ReturnType<typeof dish>;
  href: string;
}) {
  return (
    <Link
      href={href}
      style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 14px", borderRadius: 24, background: "var(--sunwash)", color: "var(--ink)" }}
    >
      <span style={{ width: 48, height: 48, borderRadius: "50%", flex: "none", background: photo.tint, color: photo.ink, display: "grid", placeItems: "center", fontSize: 22 }}>
        {photo.glyph}
      </span>
      <span style={{ flex: 1 }}>
        <b style={{ display: "block", fontWeight: 650 }}>{heading}</b>
        <span style={{ display: "block", fontSize: 15, lineHeight: 1.25 }}>{sub}</span>
      </span>
    </Link>
  );
}

function WeeklyChange({ text }: { text: string }) {
  return (
    <div style={{ marginTop: 4 }}>
      <p style={{ fontSize: 13, fontWeight: 600, color: "var(--mut)" }}>Kavya changed one thing this week</p>
      <p style={{ marginTop: 3, fontSize: 15 }}>{text}</p>
    </div>
  );
}
