"use client";

import { useEffect, useRef } from "react";
import { VB_H, VB_W, warpPath, type WarpStyle } from "./warp-path";

/**
 * Living edge on top of a section: the section's own colour rises into the one
 * above as a slow, wavy shoreline ("shore") or a torn marès-stone break ("stone").
 * Moves on its own, swells with scroll speed and lifts toward the cursor.
 * Server-rendered as a static shape (no layout shift); animates only while visible.
 * Reduced motion keeps the static shape.
 */
export default function WarpEdge({ seed = 1, style = "shore" }: { seed?: number; style?: WarpStyle }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let raf = 0;
    let visible = false;
    let lastY = window.scrollY;
    let speed = 0; // smoothed scroll speed 0..1
    let px = -1;
    let pull = 0;
    let pullTarget = 0;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      const near = e.clientY > r.top - 140 && e.clientY < r.bottom + 140;
      pullTarget = near ? 1 - Math.min(1, Math.abs(e.clientY - (r.top + r.bottom) / 2) / 160) : 0;
      px = ((e.clientX - r.left) / r.width) * VB_W;
    };

    const tick = (now: number) => {
      const y = window.scrollY;
      speed += (Math.min(1, Math.abs(y - lastY) / 60) - speed) * 0.08;
      lastY = y;
      pull += (pullTarget - pull) * 0.06;
      path.setAttribute("d", warpPath({ seed, style, t: (now - t0) / 1000, amp: speed, px, pull }));
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    }, { rootMargin: "120px 0px" });
    io.observe(svg);
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [seed, style]);

  return (
    <svg
      ref={svgRef}
      aria-hidden='true'
      focusable='false'
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio='none'
      className='warp-edge'
    >
      <path ref={pathRef} d={warpPath({ seed, style, t: 0, amp: 0, px: -1, pull: 0 })} />
    </svg>
  );
}
