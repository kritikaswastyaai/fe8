// Which 84-day pattern (motif) belongs to each programme, and its display name.
// Motif numbers and names come from the design canvas (LookPatterns.dc.html) and match
// reference-app/lib/member/programmes.ts (kept as a small standalone copy — see pattern.ts).
export interface ProgrammeMotif {
  key: string;
  name: string;
  motif: number;
}

export const PROGRAMME_MOTIFS: ProgrammeMotif[] = [
  { key: "dia", name: "Diabetes", motif: 0 },
  { key: "bp", name: "Blood pressure", motif: 2 },
  { key: "liv", name: "Fatty liver", motif: 5 },
  { key: "pcos", name: "PCOS", motif: 3 },
  { key: "thy", name: "Thyroid", motif: 6 },
  { key: "vit", name: "B12 and D", motif: 1 },
  { key: "meno", name: "Menopause", motif: 4 },
];
