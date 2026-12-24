"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../motion/prefers";

// Each greeting wears a different Mallorca pair (bg / text) — all ≥ 4.3:1
const PAIRS = [
  ["#f0703f", "#15120e"], // terracota / ink
  ["#3fd0c9", "#062a4d"], // cala / mar
  ["#8fd48a", "#1f4a33"], // verd / persiana
  ["#062a4d", "#3fd0c9"], // mar / cala
  ["#5a1e10", "#f0703f"], // teula / terracota
  ["#15120e", "#f3eee4"], // ink / calç
];

/**
 * "The hola box": the first greeting is server-rendered (SEO / no-JS).
 * Other languages are added after hydration, stacked in one grid cell so the
 * line never reflows (the box sits at the end of its own line).
 */
export default function HeroGreeting({ words }: { words: string[] }) {
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || words.length < 2) return;
    setReady(true);
  }, [words.length]);

  useEffect(() => {
    if (!ready || !box.current) return;
    let kill = () => {};
    let cancelled = false;
    import("../motion/gsap").then(({ gsap }) => {
      if (cancelled || !box.current) return;
      const items = Array.from(box.current.querySelectorAll<HTMLElement>("[data-word]"));
      gsap.set(items.slice(1), { clipPath: "inset(100% 0 0 0)" });
      const tl = gsap.timeline({ repeat: -1, delay: 2.2 });
      items.forEach((_, n) => {
        const next = (n + 1) % items.length;
        tl.to(items[n], { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "expo.inOut" }, `+=${n === 0 ? 0 : 1.5}`)
          .fromTo(items[next], { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.7, ease: "expo.inOut" }, "<0.08");
      });
      kill = () => tl.kill();
    });
    return () => { cancelled = true; kill(); };
  }, [ready]);

  const style = (i: number) => ({ backgroundColor: PAIRS[i % PAIRS.length][0], color: PAIRS[i % PAIRS.length][1] });

  return (
    <span ref={box} className='inline-grid align-bottom'>
      <span data-word className='col-start-1 row-start-1 justify-self-start whitespace-nowrap px-[0.12em] pb-[0.06em]' style={style(0)}>
        {words[0]}
      </span>
      {ready &&
        words.slice(1).map((w, i) => (
          <span key={w} data-word aria-hidden='true' className='col-start-1 row-start-1 justify-self-start whitespace-nowrap px-[0.12em] pb-[0.06em]' style={style(i + 1)}>
            {w}
          </span>
        ))}
    </span>
  );
}
