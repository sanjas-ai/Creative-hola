"use client";

import { useEffect, useRef } from "react";

/** Terracotta bar under the header showing how much of the article is read. transform-only → no layout work. */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || !bar.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = target.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [targetId]);

  return (
    <div aria-hidden='true' className='pointer-events-none fixed inset-x-0 top-[var(--header-h)] z-40 h-1'>
      <div ref={bar} className='h-full origin-left scale-x-0 bg-terracota' />
    </div>
  );
}
