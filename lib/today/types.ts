// Shapes for FE-08 ("Today: one ask"). Mirrors the documented /api/member/home response
// (see reference-app/lib/member/types.ts, MEMBER-APP-TECHNICAL-PLAN.md section 5.6) closely
// enough that swapping sample data for a real fetch later needs no UI changes — but trimmed to
// only what this one screen draws. BE-09 (the real "daily ask, good days, and pauses" backend)
// and FE-33 ("the calls every screen uses") are both To-Do, so this is stubbed sample data.

export type ProgramKey = "dia" | "dia0" | "bp" | "liv" | "pcos" | "thy" | "vit" | "meno";

export type LogKind = "sugar" | "bp" | "walk" | "energy" | "tablet" | "dose" | "night" | "meal";

export type DayPart = "dawn" | "day" | "dusk";

/** Which of FE-08's 8 states the screen draws. In the real app FE-04 (routing) decides this;
 * here it's picked by the dev harness instead. */
export type TodayState =
  | "before-day1"
  | "ask-open"
  | "logged-not-drawn"
  | "drawn"
  | "moved-ask-open"
  | "safety"
  | "off"
  | "after-84";

/** How often this programme's ask is reviewed — changes the pending-reply copy
 * ("by 6 pm" for a same-day ask vs "on Thursday" for a weekly one). */
export type Cadence = "daily" | "weekly";

export interface TodayProgramme {
  key: ProgramKey;
  name: string;
  who: string;
  part: DayPart;
  motif: number;
  logKind: LogKind;
  dish: string;
  cadence: Cadence;
  ask: string;
  why: string;
  btn: string;
  mainLabel: string;
  mainValue: string;
  mainUnit: string;
  coachChange: string;
  answeredAt: string;
}
