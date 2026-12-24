/**
 * Rajoles — Mallorcan hydraulic-tile motifs. Every motif lives in a 100×100
 * viewBox and is drawn with the foreground colour only (fill="currentColor").
 */
/** Path data for each motif (also used to draw the WebGL texture atlas). */
export const MOTIF_PATHS: { d: string; evenodd?: boolean }[] = [
  { d: "M0 0H100A100 100 0 0 1 0 100Z" }, // 0 · quarter disc
  { d: "M0 100A50 50 0 0 1 100 100Z" }, // 1 · half disc on an edge
  { d: "M0 0H100L0 100Z" }, // 2 · diagonal half
  { d: "M50 16a34 34 0 1 1 0 68a34 34 0 1 1 0-68Z" }, // 3 · centred disc
  { d: "M0 0H50A50 50 0 0 1 0 50Z M100 0V50A50 50 0 0 1 50 0Z M100 100H50A50 50 0 0 1 100 50Z M0 100V50A50 50 0 0 1 50 100Z" }, // 4 · four corner quarters
  { d: "M50 0L100 50L50 100L0 50Z" }, // 5 · diamond
  { d: "M0 30A30 30 0 0 0 30 0H70A70 70 0 0 1 0 70Z M100 70A30 30 0 0 0 70 100H30A70 70 0 0 1 100 30Z" }, // 6 · truchet arcs
  { d: "M8 0h16v100H8Z M42 0h16v100H42Z M76 0h16v100H76Z" }, // 7 · three bars
  { d: "M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84Z M50 30a20 20 0 1 0 0 40a20 20 0 1 0 0-40Z", evenodd: true }, // 8 · ring
  { d: "M24 24H76V76H24Z" }, // 9 · inset square
  { d: "M0 0H50V100H0Z" }, // 10 · half block
  { d: "M0 100A100 100 0 0 1 100 0A100 100 0 0 1 0 100Z" }, // 11 · lens
];

export const MOTIFS: React.ReactNode[] = MOTIF_PATHS.map((m, i) => (
  <path key={i} d={m.d} fillRule={m.evenodd ? "evenodd" : undefined} />
));

/** Partial rajola for the process: 1–4 corner quarters (+ centre at 4). */
export function BuildMotif({ step }: { step: number }) {
  const q = [
    "M0 0H50A50 50 0 0 1 0 50Z",
    "M100 0V50A50 50 0 0 1 50 0Z",
    "M100 100H50A50 50 0 0 1 100 50Z",
    "M0 100V50A50 50 0 0 1 50 100Z",
  ];
  return (
    <>
      {q.slice(0, step).map((d) => <path key={d} d={d} />)}
      {step >= 4 && <circle cx='50' cy='50' r='16' />}
    </>
  );
}

/** Deterministic PRNG so server and client render identical patterns. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Mallorca pairs [background, motif]
export const PAIRS: [string, string][] = [
  ["#062a4d", "#3fd0c9"], // mar / cala
  ["#3fd0c9", "#062a4d"],
  ["#1f4a33", "#8fd48a"], // persiana / verd
  ["#8fd48a", "#1f4a33"],
  ["#5a1e10", "#f0703f"], // teula / terracota
  ["#f0703f", "#15120e"],
  ["#f3eee4", "#15120e"], // calç / ink
  ["#15120e", "#f3eee4"],
];

export type TileSpec = { motif: number; rotation: number; bg: string; fg: string; delay: number };

/** Same seed → same wall, on the server (SVG) and in WebGL. */
export function buildTiles(seed: number, cols: number, rows: number, palette: "theme" | "all"): TileSpec[] {
  const rnd = seeded(seed);
  return Array.from({ length: cols * rows }, (_, i) => {
    const motif = Math.floor(rnd() * 12);
    const rotation = Math.floor(rnd() * 4) * 90;
    let bg = "var(--bg)";
    let fg = "var(--hd)";
    if (palette === "all") {
      [bg, fg] = PAIRS[Math.floor(rnd() * PAIRS.length)];
    } else {
      const r = rnd();
      if (r < 0.28) [bg, fg] = ["var(--hd)", "var(--bg)"];
      else if (r < 0.36) [bg, fg] = ["var(--color-terracota)", "var(--color-ink)"];
    }
    return { motif, rotation, bg, fg, delay: (i % cols) * 0.035 + Math.floor(i / cols) * 0.06 + rnd() * 0.12 };
  });
}
