"use client";
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { currentPart, type DayPart } from "@/lib/time";

export type NightOverride = "auto" | "day" | "night";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getSnapshot = () => window.matchMedia("(prefers-color-scheme: dark)").matches;
const getServerSnapshot = () => false;

interface ThemeCtxValue {
  /** Resolved: is the night look active right now? */
  night: boolean;
  nightOverride: NightOverride;
  setNightOverride: (v: NightOverride) => void;
  /** Resolved dawn/day/dusk, from the clock unless overridden. */
  part: DayPart;
  partOverride: DayPart | "auto";
  setPartOverride: (v: DayPart | "auto") => void;
}

const ThemeCtx = createContext<ThemeCtxValue | null>(null);

export function useTheme(): ThemeCtxValue {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}

// "Night follows the phone, with a switch in You." — FE-02 ticket text.
// This review page exposes the switch directly so both looks can be checked side by side.
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [nightOverride, setNightOverride] = useState<NightOverride>("auto");
  const [partOverride, setPartOverride] = useState<DayPart | "auto">("auto");
  const systemDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [hour, setHour] = useState(() => new Date().getHours());

  useEffect(() => {
    const id = setInterval(() => setHour(new Date().getHours()), 60_000);
    return () => clearInterval(id);
  }, []);

  const night = nightOverride === "night" || (nightOverride === "auto" && systemDark);
  const part = partOverride === "auto" ? currentPart(new Date(0, 0, 1, hour)) : partOverride;

  return (
    <ThemeCtx.Provider value={{ night, nightOverride, setNightOverride, part, partOverride, setPartOverride }}>
      <div className={night ? "lk-night" : "lk-peacock"}>{children}</div>
    </ThemeCtx.Provider>
  );
}
