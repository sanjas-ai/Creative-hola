"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../motion/prefers";

type Props = {
  query: string;
  searchLabel: string;
  resultsLabel: string;
  site: string;
  title: string;
  desc: string;
  aiLabel: string;
  aiText: string;
  aiSource: string;
  note: string;
};

/**
 * Illustrative search + AI answer. The DOM is already in its final state
 * (your site at #1), so no-JS and reduced-motion users see the result.
 * Motion: typing → results load → your result climbs to #1 → AI cites it.
 * Everything uses transforms/opacity inside fixed boxes → zero layout shift.
 */
export default function SearchDemo(p: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let revert = () => {};
    let cancelled = false;
    import("../motion/gsap").then(({ gsap }) => {
    if (cancelled) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]");
      const ours = el.querySelector<HTMLElement>("[data-ours]")!;
      const step = rows[1].offsetTop - rows[0].offsetTop;

      // Start state applied immediately (before the section is reached)
      gsap.set("[data-query]", { clipPath: "inset(0 100% 0 0)" });
      gsap.set(rows, { autoAlpha: 0, y: 12 });
      gsap.set("[data-ai]", { autoAlpha: 0, y: 24 });
      gsap.set("[data-ai-cite]", { backgroundColor: "rgba(240,112,63,0)" });
      gsap.set("[data-badge]", { scale: 0.4, autoAlpha: 0 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } });
      tl.to("[data-query]", { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: `steps(${p.query.length})` })
        .to(rows, { autoAlpha: 1, y: (i) => (i === 0 ? step * 3 : i < 4 ? -step : 0), stagger: 0.07, duration: 0.6, ease: "power3.out" }, "+=0.2")
        .to(ours, { y: 0, duration: 1.3, ease: "expo.inOut" }, "+=0.4")
        .to(rows.slice(1, 4), { y: 0, duration: 1.3, ease: "expo.inOut" }, "<")
        .to("[data-badge]", { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(2)" }, "-=0.3")
        .to("[data-ai]", { autoAlpha: 1, y: 0, duration: 1 }, "+=0.2")
        .to("[data-ai-cite]", { backgroundColor: "rgba(240,112,63,1)", duration: 0.6 }, "-=0.3");
    }, el);
    revert = () => ctx.revert();
    });
    return () => { cancelled = true; revert(); };
  }, [p.query.length]);

  return (
    <div ref={root} className='relative' aria-label={p.note} role='img'>
      {/* Search engine */}
      <div className='border border-line bg-[#1d1914] p-4 sm:p-6'>
        <div className='flex items-center gap-3 border-2 border-line px-4 py-3'>
          <svg aria-hidden='true' viewBox='0 0 16 16' className='size-4 shrink-0 text-muted'><circle cx='7' cy='7' r='5' fill='none' stroke='currentColor' strokeWidth='1.6' /><path d='m11 11 4 4' stroke='currentColor' strokeWidth='1.6' /></svg>
          <span className='relative min-w-0 truncate text-[0.95rem]'>
            <span data-query='' className='inline-block'>{p.query}</span>
            <span data-caret='' aria-hidden='true' className='ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-terracota' />
          </span>
          <span className='t-label ml-auto hidden text-muted sm:block'>{p.searchLabel}</span>
        </div>

        <p className='t-label mt-5 text-muted'>{p.resultsLabel}</p>
        <ol className='mt-3 space-y-2.5'>
          <li data-row='' data-ours='' className='relative z-10 border-2 border-cala bg-mar p-4 text-[#cbe8ea]'>
            <div className='flex items-center justify-between gap-3'>
              <p className='text-xs text-[#8db6c4]'>https://{p.site}</p>
              <span data-badge='' className='t-num bg-cala px-2 py-0.5 font-display text-sm font-extrabold text-mar'>#1</span>
            </div>
            <p className='mt-1 font-display text-lg font-bold leading-snug text-cala sm:text-xl'>{p.title}</p>
            <p className='mt-1 text-sm'>{p.desc}</p>
          </li>
          {[0.8, 0.62, 0.7, 0.55].map((w, i) => (
            <li key={i} data-row='' className='border border-line p-4' aria-hidden='true'>
              <span className='block h-2 w-1/3 bg-mares/15' />
              <span className='mt-3 block h-3 bg-mares/25' style={{ width: `${w * 100}%` }} />
              <span className='mt-2 block h-2 w-11/12 bg-mares/15' />
            </li>
          ))}
        </ol>
      </div>

      {/* AI answer */}
      <div data-ai='' className='theme-mares relative -mt-10 ml-auto w-[92%] p-5 sm:-mt-16 sm:w-[78%] sm:p-6'>
        <p className='t-label flex items-center gap-2'>
          <span aria-hidden='true' className='inline-block size-2.5 bg-terracota' /> {p.aiLabel}
        </p>
        <p className='mt-3 font-display text-xl font-bold leading-snug tracking-tight'>
          {p.aiText} <mark data-ai-cite='' className='bg-terracota px-1 text-ink'>{p.site}</mark>.
        </p>
        <p className='t-label mt-4 text-muted'>{p.aiSource}: {p.site}</p>
      </div>
      <p className='t-label mt-4 text-right text-muted'>{p.note}</p>
    </div>
  );
}
