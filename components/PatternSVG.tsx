"use client";
import { pattern } from "@/lib/pattern";

// The 84-day loop pattern. Copied from reference-app/components/PatternSVG.tsx (kept as a
// standalone copy of the design canvas' generator — see lib/pattern.ts).
export default function PatternSVG({ upto, motif, size }: { upto: number; motif: number; size: number }) {
  const q = pattern({ upto, motif });
  return (
    <svg viewBox="-12.6 -12.6 25.2 25.2" width={size} height={size} role="img" aria-label={`Your pattern, ${q.good} good days`}>
      <path d={q.next} fill="none" stroke="var(--off)" strokeWidth={0.46} strokeLinecap="round" />
      <path d={q.gone} fill="none" stroke="var(--dot)" strokeWidth={0.46} strokeLinecap="round" opacity={0.6} />
      <path d={q.done} fill="none" stroke="var(--dot)" strokeWidth={0.6} strokeLinecap="round" />
      <path d={q.line} fill="none" stroke="var(--line)" strokeWidth={0.24} />
      <circle cx={q.rx} cy={q.ry} r={0.62} fill="none" stroke="var(--sun)" strokeWidth={0.22} />
    </svg>
  );
}
