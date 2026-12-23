// Port of the 84-day diamond pattern generator from the design canvas' app.js
// (project/app.js in the "Member app build plan" design artifact), kept behaviour-identical.
// Mirrors reference-app/lib/member/pattern.ts (reference-app is read-only reference; this is
// a standalone copy so stage-02 has no dependency on it).

type Cell = [number, number];

const cells: Cell[] = [];
(function build() {
  for (let k = 1; k <= 6; k++) {
    const ring: Cell[] = [];
    for (let i = 0; i < k; i++) {
      const a = i + 0.5;
      const b = k - 1 - i + 0.5;
      ([[a, b], [-a, b], [a, -b], [-a, -b]] as Cell[]).forEach((c) => ring.push(c));
    }
    ring.sort((p, q) => ang(p) - ang(q));
    cells.push(...ring);
  }
})();
function ang(c: Cell) {
  const t = Math.atan2(c[0], -c[1]);
  return t < 0 ? t + 7 : t;
}
const at: Record<string, number> = {};
cells.forEach((c, i) => {
  at[`${c[0]},${c[1]}`] = i;
});

type Motif = (x: number, y: number) => boolean;
export const MOTIF: Motif[] = [
  () => true,
  (x, y) => !((Math.abs(x) + Math.abs(y)) % 3 === 1.5),
  (x, y) => !(Number.isInteger(x) ? Math.abs(x) % 2 === 1 : Math.abs(y) % 2 === 1),
  (x, y) => !(Math.abs(Math.abs(x) - Math.abs(y)) < 0.6 && Math.abs(x) + Math.abs(y) > 1),
  (x, y) => !(Number.isInteger(x) && x !== 0 && Math.abs(y) % 2 === 0.5),
  (x, y) => {
    const s = Math.abs(x) + Math.abs(y);
    return s !== 4.5;
  },
  (x, y) => !(Math.abs(x) === 2 || Math.abs(y) === 2),
];

const R = 0.6;
const Q = Math.SQRT1_2;

function loop(i: number, on: (n: number) => boolean, m: number): string {
  const c = cells[i];
  const X = c[0] * 2;
  const Y = c[1] * 2;
  const f = MOTIF[m || 0];
  function open(dx: number, dy: number) {
    const n = at[`${c[0] + dx},${c[1] + dy}`];
    return n !== undefined && on(n) && f(c[0] + dx / 2, c[1] + dy / 2);
  }
  const dirs: [number, number][] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const S = dirs.map((v) => {
    const o = open(v[0], v[1]);
    const r = o ? 1 : R;
    const tan = [-v[1], v[0]];
    return {
      x: v[0] * r,
      y: v[1] * r,
      out: o ? [(tan[0] - v[0]) * Q, (tan[1] - v[1]) * Q] : tan,
      in: o ? [(tan[0] + v[0]) * Q, (tan[1] + v[1]) * Q] : tan,
    };
  });
  const n = (v: number) => +v.toFixed(2);
  let d = `M${n(X + S[0].x)} ${n(Y + S[0].y)}`;
  for (let j = 0; j < 4; j++) {
    const A = S[j];
    const B = S[(j + 1) % 4];
    const h = Math.hypot(A.x - B.x, A.y - B.y) * 0.42;
    d += `C${[X + A.x + A.out[0] * h, Y + A.y + A.out[1] * h, X + B.x - B.in[0] * h, Y + B.y - B.in[1] * h, X + B.x, Y + B.y].map(n).join(" ")}`;
  }
  return d + "Z";
}

export const MISS = [4, 9, 10, 15, 20];

function dots(list: number[]) {
  return list.map((i) => `M${cells[i][0] * 2} ${cells[i][1] * 2}h0`).join("");
}

export interface PatternResult {
  line: string;
  today: string;
  tx: number;
  ty: number;
  good: number;
  done: string;
  gone: string;
  next: string;
  rx: number;
  ry: number;
}

export function pattern(o: { upto?: number; motif?: number; miss?: number[]; todayDone?: boolean }): PatternResult {
  const upto = o.upto == null ? 22 : o.upto;
  const m = o.motif || 0;
  const miss = o.miss || MISS;
  const on = (i: number) => {
    const d = i + 1;
    return (d <= upto && miss.indexOf(d) < 0) || !!(o.todayDone && d === upto + 1);
  };
  const done: number[] = [];
  const gone: number[] = [];
  const next: number[] = [];
  cells.forEach((_, i) => {
    const d = i + 1;
    (on(i) ? done : d <= upto ? gone : next).push(i);
  });
  const t = Math.min(upto, 83);
  return {
    line: done.filter((i) => !(o.todayDone && i === t)).map((i) => loop(i, on, m)).join(""),
    today: loop(t, on, m),
    tx: cells[t][0] * 2,
    ty: cells[t][1] * 2,
    good: done.length,
    done: dots(done),
    gone: dots(gone),
    next: dots(next.filter((i) => i !== t && i !== 71)),
    rx: cells[71][0] * 2,
    ry: cells[71][1] * 2,
  };
}
