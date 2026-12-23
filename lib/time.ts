// "The top of Today changes with the clock: dawn until 9am, day until 6pm, dusk after
// (times are a proposal)." — FE-02 ticket text.
export type DayPart = "dawn" | "day" | "dusk";

export function partForHour(hour: number): DayPart {
  if (hour < 9) return "dawn";
  if (hour < 18) return "day";
  return "dusk";
}

export function currentPart(d: Date = new Date()): DayPart {
  return partForHour(d.getHours());
}
