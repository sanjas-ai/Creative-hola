"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/*
 * "CREATIVE HOLA" ⇄ "CH■"
 *
 * One rAF loop, transforms + opacity only (no layout per frame):
 *  · Fold: the letters between C/H and after H scale to 0 from their left edge,
 *    right to left, power3.inOut, 35 ms apart. Everything after a folding letter
 *    slides left by exactly the width it gives up.
 *  · Square: the terracotta full stop rides the word's right edge on a critically
 *    damped spring, so it trails the fold with weight instead of being glued to it.
 *    It stretches along its velocity and settles as it lands after the H — the
 *    favicon mark. Unfolding, it rides back out to the end of HOLA and fades.
 *  · Interruptible: any state change reverses from the current frame.
 */
const TEXT = "CREATIVE HOLA".split("");
const KEEP = new Set([0, 9]); // C and H stay
const FOLD = TEXT.map((_, i) => i).filter((i) => !KEEP.has(i));
const DUR = 0.55; // s per letter
const STAGGER = 0.035; // s between letters
const TOTAL = DUR + STAGGER * (FOLD.length - 1);
const OMEGA = 26; // spring stiffness (rad/s); ζ = 1 → no overshoot into the H
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // power3.inOut
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export default function Wordmark({ compact = false, className }: { compact?: boolean; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const api = useRef<{ to: (target: number) => void } | null>(null);
  const target = useRef(compact ? 1 : 0);
  const hover = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const spans = [...el.querySelectorAll<HTMLElement>(".wm-k, .wm-l")];
    const sq = el.querySelector<HTMLElement>(".wm-sq")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let widths: number[] = [];
    let p = target.current; // 0 = full name, 1 = "CH■"
    let from = p, to = p, start = 0, span = 0, last = 0, raf = 0;
    let sx = 0, sv = 0, prev = 0; // square: spring position (px of shift), velocity, last edge

    // Lay out letters for progress p; returns how far the word's right edge moved left
    const letters = () => {
      let shift = 0;
      spans.forEach((s, i) => {
        const k = FOLD.indexOf(i);
        if (k < 0) {
          s.style.transform = shift ? `translate3d(${-shift}px,0,0)` : "";
          return;
        }
        const delay = (FOLD.length - 1 - k) * STAGGER; // rightmost folds first
        const t = ease(clamp((p * TOTAL - delay) / DUR));
        const sc = 1 - t;
        s.style.transform = `translate3d(${-shift}px,0,0) scaleX(${sc.toFixed(4)})`;
        s.style.opacity = (Math.min(1, sc * 1.6)).toFixed(3);
        shift += widths[i] * t;
      });
      return shift;
    };

    const square = (shift: number, dt: number) => {
      if (reduce || dt === 0) { sx = shift; sv = 0; prev = shift; }
      else {
        // critically damped spring toward the edge (semi-implicit Euler, sub-stepped)
        const n = Math.ceil(dt / 0.008), h = dt / n;
        for (let i = 0; i < n; i++) { sv += (-2 * OMEGA * sv - OMEGA * OMEGA * (sx - shift)) * h; sx += sv * h; }
        // it may trail outside the word, never sink into the letters: opening, it rides the edge
        if (sx > shift) { sv = (shift - prev) / dt; sx = shift; }
      }
      prev = shift;
      // stretch along the motion, keep area: a fast square reads as moving, a still one as a full stop
      const st = 1 + Math.min(Math.abs(sv) / 900, 0.55);
      const o = smooth(0, 0.14, p); // fades in as the fold starts, out as the name finishes opening
      sq.style.transform = `translate3d(${-sx}px,0,0) scale(${st.toFixed(3)},${(1 / st).toFixed(3)})`;
      sq.style.opacity = o.toFixed(3);
      return Math.abs(sx - shift) > 0.05 || Math.abs(sv) > 0.5;
    };

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const tweening = span > 0 && now - start < span * 1000;
      p = span > 0 ? from + (to - from) * clamp((now - start) / (span * 1000)) : to;
      const moving = square(letters(), dt);
      if (tweening || moving) raf = requestAnimationFrame(frame);
      else { raf = 0; last = 0; }
    };

    const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

    const measure = () => {
      [...spans, sq].forEach((s) => { s.style.transform = ""; });
      widths = spans.map((s) => s.getBoundingClientRect().width);
      sx = letters(); sv = 0; square(sx, 0);
    };

    api.current = {
      to(next) {
        if (next === to) return;
        from = p; to = next;
        span = reduce ? 0 : Math.abs(to - from) * TOTAL; // a half-done fold reverses in half the time
        start = performance.now();
        if (reduce) { p = to; measure(); return; }
        kick();
      },
    };

    // Hover / focus on the logo link unfolds it
    const link = el.closest("a");
    const set = (h: boolean) => () => { hover.current = h; api.current?.to(target.current && !h ? 1 : 0); };
    const on = set(true), off = set(false);
    link?.addEventListener("pointerenter", on);
    link?.addEventListener("pointerleave", off);
    link?.addEventListener("focus", on);
    link?.addEventListener("blur", off);

    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", measure);
      link?.removeEventListener("pointerenter", on);
      link?.removeEventListener("pointerleave", off);
      link?.removeEventListener("focus", on);
      link?.removeEventListener("blur", off);
    };
  }, []);

  useEffect(() => {
    target.current = compact ? 1 : 0;
    api.current?.to(compact && !hover.current ? 1 : 0);
  }, [compact]);

  return (
    <span
      ref={root}
      className={cn("wm font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[-0.03em]", className)}
      aria-hidden='true'
    >
      {TEXT.map((ch, i) => (
        <span key={i} className={KEEP.has(i) ? "wm-k" : "wm-l"}>{ch}</span>
      ))}
      <span className='wm-sq' />
    </span>
  );
}
