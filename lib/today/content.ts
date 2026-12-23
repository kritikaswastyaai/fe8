// Per-programme sample copy for FE-08, ported verbatim from the dietitian/product-approved
// wording in reference-app/lib/member/programmes.ts (itself ported from the design canvas),
// trimmed to only the fields Today draws. Motif numbers match design/shared-components'
// PROGRAMME_MOTIFS so the header pattern matches FE-02's canonical set; dia0 (diabetes, no
// meter) shares dia's motif since it's a logging variant of the same programme, not a separate
// pattern. Per the user's call: one doctor, Dr. Rao, across every programme (see also
// reference-app, which never uses a second name).
import type { ProgramKey, TodayProgramme } from "./types";

const dia: TodayProgramme = {
  key: "dia",
  name: "Diabetes",
  who: "Suresh",
  part: "day",
  motif: 0,
  logKind: "sugar",
  dish: "bhindi",
  cadence: "daily",
  ask: "Lunch with 2 rotis, not 3",
  why: "Last Tuesday\u2019s lunch took you to 171. Same dal, one roti less, then check at two hours.",
  btn: "Add my 2-hour reading",
  mainLabel: "Morning sugar",
  mainValue: "128",
  mainUnit: "mg/dL",
  coachChange: "Your rice moved from dinner to lunch. Mornings ran high after rice nights.",
  answeredAt: "4:55",
};

const dia0: TodayProgramme = {
  ...dia,
  key: "dia0",
  name: "Diabetes, no meter",
  logKind: "meal",
  dish: "lunch",
  ask: "Send me your lunch",
  why: "No meter needed. I read your sugar story from what\u2019s on the plate, and from your walks.",
  btn: "Take a photo",
  mainLabel: "Good lunches",
  mainValue: "3",
  mainUnit: "of 4",
  coachChange: "We work from meals and your waist. Your blood test on 9 Feb gives us the number.",
};

const bp: TodayProgramme = {
  key: "bp",
  name: "Blood pressure",
  who: "Farida",
  part: "dusk",
  motif: 2,
  logKind: "bp",
  dish: "cook",
  cadence: "weekly",
  ask: "Tonight\u2019s reading, 4 of 14",
  why: "Seven days of readings, then you rest until week 8. Your average opens at the end.",
  btn: "Sit with me",
  mainLabel: "Measuring week",
  mainValue: "3",
  mainUnit: "of 14",
  coachChange: "Half a spoon less salt in the family dal. Pickle stays, on Sundays.",
  answeredAt: "4:55",
};

const liv: TodayProgramme = {
  key: "liv",
  name: "Fatty liver",
  who: "Arjun",
  part: "dusk",
  motif: 5,
  logKind: "walk",
  dish: "walk",
  cadence: "daily",
  ask: "20 brisk minutes before dinner",
  why: "You\u2019re at 90 of 150 minutes this week. Fast enough that talking takes effort.",
  btn: "I walked",
  mainLabel: "Waist",
  mainValue: "97",
  mainUnit: "cm",
  coachChange: "Roasted chana instead of evening namkeen. It was there five days out of seven.",
  answeredAt: "4:55",
};

const pcos: TodayProgramme = {
  key: "pcos",
  name: "PCOS",
  who: "Neha",
  part: "day",
  motif: 3,
  logKind: "energy",
  dish: "chana",
  cadence: "daily",
  ask: "How\u2019s your energy now?",
  why: "You picked tiredness first. Chana went in at lunch, so this afternoon is the test.",
  btn: "Show me",
  mainLabel: "Low days",
  mainValue: "1",
  mainUnit: "of 7",
  coachChange: "Strength moved to Monday and Thursday. Wednesday was never going to happen.",
  answeredAt: "4:55",
};

const thy: TodayProgramme = {
  key: "thy",
  name: "Thyroid",
  who: "Meera",
  part: "dawn",
  motif: 6,
  logKind: "tablet",
  dish: "chai",
  cadence: "weekly",
  ask: "Tablet now, chai in an hour",
  why: "One early chai was last week\u2019s only slip. Keep the strip by your toothbrush.",
  btn: "Taken just now",
  mainLabel: "Clear mornings",
  mainValue: "17",
  mainUnit: "of 22",
  coachChange: "Calcium moved to after lunch. It sat too close to your thyroid tablet.",
  answeredAt: "6:40",
};

const vit: TodayProgramme = {
  key: "vit",
  name: "B12 and D",
  who: "Ritu",
  part: "day",
  motif: 1,
  logKind: "dose",
  dish: "dalrice",
  cadence: "weekly",
  ask: "This week\u2019s vitamin D, with lunch",
  why: "It goes in better with a proper meal. Tuesday is your day, every week.",
  btn: "I\u2019m having it now",
  mainLabel: "Weekly doses",
  mainValue: "3",
  mainUnit: "of 8",
  coachChange: "Curd at breakfast, one egg at lunch, so the level holds after the course.",
  answeredAt: "1:20",
};

const meno: TodayProgramme = {
  key: "meno",
  name: "Menopause",
  who: "Anita",
  part: "dawn",
  motif: 4,
  logKind: "night",
  dish: "balcony",
  cadence: "daily",
  ask: "How did last night go?",
  why: "You chose broken sleep. A short note each morning shows us which nights to work on.",
  btn: "Tell Kavya",
  mainLabel: "Hard nights",
  mainValue: "1",
  mainUnit: "of 7",
  coachChange: "Your last chai moved to 4 pm, and strength to mornings.",
  answeredAt: "7:30",
};

export const TODAY_PROGRAMMES: Record<ProgramKey, TodayProgramme> = { dia, dia0, bp, liv, pcos, thy, vit, meno };

export function todayProgrammeOf(key: ProgramKey): TodayProgramme {
  return TODAY_PROGRAMMES[key] || TODAY_PROGRAMMES.dia;
}
