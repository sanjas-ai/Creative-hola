/** Shared math for the living section edges (server + client). Pure, no DOM. */

export const VB_W = 1440; // viewBox width; the SVG stretches to any screen width
export const VB_H = 64; // viewBox height (the edge's max rise)
const N = 96; // samples across the width

export type WarpStyle = "shore" | "stone";

/** Cheap deterministic hash noise in [-1, 1] */
function hash(i: number, seed: number) {
  const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}

export type WarpInput = {
  seed: number;
  style: WarpStyle;
  t: number; // seconds
  amp: number; // extra amplitude from scroll speed, 0..1
  px: number; // pointer x in viewBox units (or -1)
  pull: number; // pointer bulge strength 0..1
};

/** Height (0..VB_H, measured up from the bottom) of the edge at sample i */
function heightAt(i: number, { seed, style, t, amp, px, pull }: WarpInput) {
  const x = (i / N) * VB_W;
  const u = x / VB_W;
  // Slow swell: three drifting sines, like water at a cala
  let h =
    Math.sin(u * 6.1 + t * 0.35 + seed) * 7 +
    Math.sin(u * 13.7 - t * 0.52 + seed * 2.3) * 4 +
    Math.sin(u * 27.3 + t * 0.8 + seed * 0.7) * 1.6;
  h *= 1 + amp * 1.8;
  // Marès stone: a fixed rough break on top of the swell
  if (style === "stone") h += hash(i, seed) * 3.2 + hash(i * 3, seed + 1) * 1.4;
  // The cursor pulls the edge up around it
  if (px >= 0 && pull > 0) {
    const d = (x - px) / 170;
    h += Math.exp(-d * d) * 22 * pull;
  }
  return Math.max(2, Math.min(VB_H - 2, 22 + h));
}

/** SVG path filling from the wavy edge down to the bottom of the box */
export function warpPath(input: WarpInput) {
  const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) pts.push([(i / N) * VB_W, VB_H - heightAt(i, input)]);
  let d = `M0 ${VB_H} L0 ${pts[0][1].toFixed(1)}`;
  if (input.style === "stone") {
    for (const [x, y] of pts) d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  } else {
    // smooth: quadratic curves through midpoints
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
    }
    d += ` L${VB_W} ${pts[pts.length - 1][1].toFixed(1)}`;
  }
  return `${d} L${VB_W} ${VB_H} Z`;
}
