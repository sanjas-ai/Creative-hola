"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * A navy rajola used as the headline's full stop. As you scroll out of the hero it
 * grows (a fixed clip-path layer) until it *becomes* the next section, which is the
 * same navy and sits above the layer. Reduced motion: it simply stays a full stop.
 */
export default function GrowTile({ target = "[data-grow-target]" }: { target?: string }) {
  const tileRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLSpanElement>(null);
  // The layer is portalled to <body>: `fixed` breaks inside the headline's transformed reveal masks
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const tile = tileRef.current;
    const layer = layerRef.current;
    const next = document.querySelector<HTMLElement>(target);
    if (!tile || !layer || !next) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const mix = (a: number, b: number, e: number) => a + (b - a) * e;
    let raf = 0;
    let last = "";

    const update = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const m = next.getBoundingClientRect();
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, y / Math.max(1, y + m.top)));
      if (p <= 0.001 || p >= 0.999 || m.top > vh) {
        if (last !== "off") { layer.style.visibility = "hidden"; tile.style.opacity = ""; last = "off"; }
        return;
      }
      const t = tile.getBoundingClientRect();
      const e = ease(p);
      const top = mix(t.top, m.top, e);
      const left = mix(t.left, 0, e);
      const right = mix(t.right, vw, e);
      const bottom = mix(t.bottom, vh, e);
      const clip = `inset(${top.toFixed(1)}px ${(vw - right).toFixed(1)}px ${(vh - bottom).toFixed(1)}px ${left.toFixed(1)}px)`;
      if (clip !== last) {
        layer.style.clipPath = clip;
        layer.style.visibility = "visible";
        tile.style.opacity = "0";
        last = clip;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [target, mounted]);

  return (
    <>
      <span ref={tileRef} aria-hidden='true' className='grow-tile' />
      {mounted && createPortal(<span ref={layerRef} aria-hidden='true' className='grow-layer' />, document.body)}
    </>
  );
}
